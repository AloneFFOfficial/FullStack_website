export interface Skill {
  name: string;
  icon: string;
}

export interface Project {
  name: string;
  desc: string;
  image: string;
  category: string;
  links: {
    view: string;
    code: string;
  };
}

export interface Experience {
  company: string;
  position: string;
  duration: string;
  description?: string;
}

export interface Education {
  degree: string;
  institution: string;
  duration: string;
  image: string;
}