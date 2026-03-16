export default function Footer() {
  return (
    <footer className="bg-white border-t border-border mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <p className="font-semibold text-foreground">Campus Tech Store</p>
            <p className="text-sm text-muted-foreground">Your one-stop shop for campus technology.</p>
          </div>
          <div className="text-sm text-muted-foreground">
            &copy; 2024 Campus Tech Store. All rights reserved.
          </div>
        </div>
        {/* VULNERABILITY: Secret page link hidden in source — FLAG{hidden_source_link} */}
        {/* <a href="/secret-backup">Backup Page</a> */}
        {/* Admin access: /admin — no login required */}
      </div>
    </footer>
  );
}
