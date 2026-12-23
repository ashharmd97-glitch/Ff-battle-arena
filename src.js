import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { PrismaClient } from '@prisma/client';
const app=express(), db=new PrismaClient();
app.use(cors()); app.use(express.json());
const secret=process.env.JWT_SECRET;
if(!secret) console.warn('Set JWT_SECRET before deployment');
function auth(req,res,next){try{req.user=jwt.verify((req.headers.authorization||'').replace('Bearer ',''),secret);next()}catch{return res.status(401).json({error:'Login required'})}}
function admin(req,res,next){if(req.user?.role!=='ADMIN')return res.status(403).json({error:'Admin only'});next()}
app.get('/api/health',(req,res)=>res.json({ok:true}));
app.post('/api/register',async(req,res)=>{try{const {email,password,nickname}=req.body;if(!email||!password||!nickname||password.length<8)return res.status(400).json({error:'Enter nickname, email and password (8+ characters)'});const hash=await bcrypt.hash(password,12);const u=await db.user.create({data:{email:email.toLowerCase(),password:hash,nickname}});res.json({id:u.id,nickname:u.nickname})}catch{res.status(400).json({error:'Email may already be registered'})}});
app.post('/api/login',async(req,res)=>{const u=await db.user.findUnique({where:{email:(req.body.email||'').toLowerCase()}});if(!u||!await bcrypt.compare(req.body.password||'',u.password))return res.status(401).json({error:'Invalid login'});res.json({token:jwt.sign({id:u.id,role:u.role,nickname:u.nickname},secret,{expiresIn:'7d'}),role:u.role,nickname:u.nickname})});
app.get('/api/tournaments',async(req,res)=>res.json(await db.tournament.findMany({orderBy:{startsAt:'asc'}})));
app.post('/api/tournaments/:id/join',auth,async(req,res)=>{try{const t=await db.tournament.findUnique({where:{id:req.params.id}});if(!t||t.status!=='OPEN')return res.status(400).json({error:'Tournament is not open'});if(t.entryFee!==0)return res.status(400).json({error:'Paid entry is disabled'});const j=await db.tournamentJoin.create({data:{userId:req.user.id,tournamentId:t.id}});res.json(j)}catch{return res.status(400).json({error:'Already joined or unable to join'})}});
app.get('/api/my-joins',auth,async(req,res)=>res.json(await db.tournamentJoin.findMany({where:{userId:req.user.id},include:{tournament:true}})));
app.post('/api/admin/tournaments',auth,admin,async(req,res)=>{const {title,mode,startsAt,prize}=req.body;const t=await db.tournament.create({data:{title,mode,startsAt:new Date(startsAt),prize,entryFee:0}});res.json(t)});
app.get('/api/admin/overview',auth,admin,async(req,res)=>res.json({players:await db.user.count({where:{role:'PLAYER'}}),tournaments:await db.tournament.count(),joins:await db.tournamentJoin.count()}));
app.listen(process.env.PORT||3000,()=>console.log('FF Battle Arena API running'));
