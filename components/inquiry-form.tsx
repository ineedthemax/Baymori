"use client";
import {FormEvent,useRef,useState} from "react";
export default function InquiryForm({kind="project"}:{kind?:"project"|"transfer"}){
 const [message,setMessage]=useState("");
 const [busy,setBusy]=useState(false);
 const [accepted,setAccepted]=useState(false);
 const pending=useRef(false);
 const retry=useRef({body:"",id:""});
 async function submit(event:FormEvent<HTMLFormElement>){
   event.preventDefault();
   if(pending.current || accepted) return;
   pending.current=true;
   setBusy(true);
   setMessage("Sending your inquiry…");
   try {
     const fields=Object.fromEntries(new FormData(event.currentTarget));
     const tag=new URLSearchParams(window.location.search).get("utm_source") || "";
     const source=/^[a-z0-9_-]{1,80}$/i.test(tag) ? tag : "";
     const payload={...fields,kind,source};
     const body=JSON.stringify(payload);
     if(retry.current.body!==body) retry.current={body,id:crypto.randomUUID()};
     const response=await fetch("/api/inquiries",{
       method:"POST",headers:{"Content-Type":"application/json"},
       body:JSON.stringify({...payload,id:retry.current.id}),signal:AbortSignal.timeout(16000)
     });
     if(!response.ok || !(await response.json()).accepted) throw new Error();
     setAccepted(true);
     setMessage("Thank you. Your inquiry has been sent to Baymori.");
   } catch {
     setMessage("We couldn’t confirm your inquiry. Your answers are still here. Try again or use the email link below.");
   } finally { pending.current=false; setBusy(false); }
 }
 return <form className="native-inquiry form-card" onSubmit={submit}><span className="form-kicker">{kind==="transfer"?"MIGRATION ASSESSMENT":"PROJECT INQUIRY"}</span><h3>Start with a conversation.</h3><p>Tell us what you need. Send your inquiry directly to Baymori.</p><label>Your name<input name="name" autoComplete="name" required maxLength={100}/></label><label>Email<input name="email" type="email" autoComplete="email" required maxLength={254}/></label><label>Business or creator name<input name="business" autoComplete="organization" maxLength={150}/></label><label>Website {kind==="project"&&"(optional)"}<input name="website" type="url" placeholder="https://" required={kind==="transfer"} maxLength={300}/></label><label>What do you need?<select name="service" defaultValue={kind==="transfer"?"Hosting or transfer":""} required><option value="" disabled>Select a service</option>{["Website build","Hosting or transfer","SEO foundations","Connected tools and automation","Not sure yet"].map(x=><option key={x}>{x}</option>)}</select></label><label>What would you like to improve?<textarea name="details" rows={4} required minLength={10} maxLength={1200}/></label><p className="form-note">We use these details to review your request and reply by email. Please don’t include passwords, payment details or sensitive personal information. <a href="/privacy/">Read our Privacy Notice.</a></p><button className="btn btn-copper" type="submit" disabled={busy || accepted}>{accepted ? "Inquiry sent" : busy ? "Sending…" : "Send inquiry"}</button><p role="status">{message}</p><a href="mailto:max@kijijimgmt.com">Prefer email? Contact max@kijijimgmt.com directly.</a></form>;
}
