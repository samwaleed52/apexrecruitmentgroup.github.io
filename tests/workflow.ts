import { prisma } from '../lib/db';
async function main(){
  const job=await prisma.job.create({data:{slug:`qa-${Date.now()}`,title:'QA Public Job',clientName:'Apex QA Client',industry:'Technology',location:'Remote',employmentType:'Full-time',experienceLevel:'Entry',languages:'English',skills:'Testing',description:'A public job used to verify persistence workflow.',responsibilities:'Validate public website workflows.',requirements:'Attention to detail and clear communication.',status:'PUBLISHED'}});
  const app=await prisma.jobApplication.create({data:{jobId:job.id,fullName:'Test Candidate',email:'candidate@example.com',phone:'+100000000',country:'US',city:'New York',nationality:'American',currentJobTitle:'Analyst',yearsExperience:2,education:'Bachelor',skills:'Testing',languages:'English',availability:'Immediate'}});
  const employer=await prisma.employerInquiry.create({data:{companyName:'Test Employer',contactPerson:'Hiring Lead',jobTitle:'Director',email:'employer@example.com',phone:'+100000001',industry:'Tech',numberOfPositions:1,positions:'Analyst',location:'Remote',employmentType:'Full-time',requiredExperience:'2 years',requiredLanguages:'English',hiringTimeline:'30 days'}});
  const contact=await prisma.contactMessage.create({data:{name:'Contact Person',email:'contact@example.com',subject:'Hello',message:'This is a valid workflow verification message.'}});
  if(!app.id||!employer.id||!contact.id) throw new Error('Workflow persistence failed');
  console.log('workflow ok', {job:job.id, application:app.id, employer:employer.id, contact:contact.id});
}
main().finally(()=>prisma.$disconnect());
