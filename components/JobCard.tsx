import Link from 'next/link';
export function JobCard({job}:{job:any}){return <article className="card job"><div><h3>{job.title}</h3><p className="muted">{job.clientName} · {job.location} · {job.industry}</p><p><span className="pill">{job.employmentType}</span> <span className="pill">{job.experienceLevel}</span></p></div><Link className="btn" href={`/jobs/${job.slug}`}>View Job</Link></article>}
