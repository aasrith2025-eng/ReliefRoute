import React, {useEffect,useState} from 'react';
import axios from 'axios';
import {ShieldCheck, Waves} from 'lucide-react';
export default function App(){
 const [health,setHealth]=useState('Checking backend…');
 useEffect(()=>{axios.get('/api/health').then(()=>setHealth('Backend connected')).catch(()=>setHealth('Backend offline — start Flask'));},[]);
 return <main className="container py-5"><div className="hero p-4 p-md-5 rounded-4"><Waves size={44}/><p className="text-uppercase mt-3 small">Flood & cyclone coordination</p><h1 className="display-4 fw-bold">ReliefRoute</h1><p className="lead">A safer, connected response starts here.</p><span role="status" className="badge text-bg-light">{health}</span></div><div className="row g-3 mt-3">{['Citizen reporting','Incident dashboard','Emergency map','Resource coordination'].map(x=><div key={x} className="col-12 col-md-6"><article className="card p-4 h-100"><h2 className="h5">{x}</h2><p className="text-secondary mb-0">Module scaffold — implementation pending.</p></article></div>)}</div><p className="mt-4 text-secondary"><ShieldCheck size={20}/> Hackathon prototype — not an emergency dispatch service.</p></main>;
}
