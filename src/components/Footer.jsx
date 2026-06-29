export default function Footer() {
  return (
    <footer className="w-full py-stack-lg px-gutter-mobile md:px-gutter-desktop flex flex-col md:flex-row justify-between items-center gap-stack-md bg-surface-container-low border-t border-border-subtle mt-auto">
      <div className="font-headline-lg text-headline-lg font-black text-primary">
        DotaBURGUERS
      </div>
      <nav className="flex flex-wrap justify-center gap-4 md:gap-8">
        <a className="font-body-base text-body-base text-on-surface-variant hover:text-primary transition-colors" href="#">
          Aviso de Privacidad
        </a>
        <a className="font-body-base text-body-base text-on-surface-variant hover:text-primary transition-colors" href="#">
          Términos del Servicio
        </a>
        <a className="font-body-base text-body-base text-on-surface-variant hover:text-primary transition-colors" href="#">
          Contacto
        </a>
        <a className="font-body-base text-body-base text-on-surface-variant hover:text-primary transition-colors" href="#">
          Soporte
        </a>
      </nav>
      <div className="font-body-base text-body-base text-on-surface-variant">
        &copy; 2024 DotaBURGUERS. Todos los derechos reservados.
      </div>
    </footer>
  );
}
