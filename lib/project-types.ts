export interface ProjectRecord {
  slug: string;
  number: number;
  title: string;
  shortDescription: string;
  longDescription: string;
  image: {
    src: string;
    alt: string;
  };
  technologies: string[];
  links: {
    demo?: string;
    code?: string;
  };
}
