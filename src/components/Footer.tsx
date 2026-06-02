
function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer>
      <p>© {year} Diana Chukhrai</p>
    </footer>
  );
}

export default Footer;