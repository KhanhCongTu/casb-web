import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="border-t border-line pb-28 pt-10 text-sm text-mu">
      <div className="mx-auto flex w-[min(1200px,92%)] flex-wrap items-center justify-between gap-5">
        <Logo size={36} />
        <span>© {new Date().getFullYear()} CASB Keyboard. Gõ phím, đúng chất.</span>
      </div>
    </footer>
  );
}
