// CSS module declarations
declare module '*.css' {
  const content: string;
  export default content;
}

declare module '*.scss' {
  const content: string;
  export default content;
}

declare module '*.sass' {
  const content: string;
  export default content;
}

// Specific library CSS files
declare module 'bootstrap/dist/css/bootstrap.min.css';
declare module 'animate.css/animate.min.css';
declare module 'owl.carousel/dist/assets/owl.carousel.css';
declare module 'owl.carousel/dist/assets/owl.theme.default.css';
declare module 'lightbox2/dist/css/lightbox.min.css';

// Local CSS files
declare module '*.css' {
  const content: string;
  export default content;
}