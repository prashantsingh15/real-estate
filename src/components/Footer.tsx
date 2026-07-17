export default function Footer() {
  return (
    <footer className="border-t border-ivory/10 py-10">
      <div className="container-edge flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-display tracking-[0.15em] text-sm">AURELIA</p>
        <p className="text-xs text-ivory/40 font-body">
          © {new Date().getFullYear()} Aurelia Residences. Shown by private appointment only.
        </p>
      </div>
    </footer>
  );
}
