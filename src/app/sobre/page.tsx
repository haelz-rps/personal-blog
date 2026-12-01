import { getAboutData } from '@/lib/about';
import { withBasePath, withBasePathInHtml } from '@/lib/base-path';

export const metadata = {
  title: 'Sobre',
};

export default async function About() {
  const about = await getAboutData();

  return (
    <div className="row justify-content-center">
      <div className="col-lg-8">
        <header className="d-flex flex-column flex-sm-row align-items-center text-center text-sm-start gap-4 mb-4 border-bottom pb-4">
          <img
            src={withBasePath(about.photo)}
            alt={about.name}
            width="128"
            height="128"
            className="rounded-circle object-fit-cover"
          />
          <div>
            <h1 className="fw-bolder mb-1">{about.name}</h1>
            <p className="text-muted mb-3">{about.headline} · {about.location}</p>
            <a href={about.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-outline-secondary btn-sm">
              LinkedIn
            </a>
          </div>
        </header>
        <section className="about-content fs-5 lh-lg" dangerouslySetInnerHTML={{ __html: withBasePathInHtml(about.contentHtml) }} />
      </div>
    </div>
  );
}
