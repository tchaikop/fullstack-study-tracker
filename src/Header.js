function Header() {
  return (
    <div className="Header">
      <h2 className="main-title">Tchaikop의 풀스택 웹앱 개발자 프로젝트</h2>
      <p className="sub-title">Tchaikop's Full-Stack Web App Developer Project</p>
      <div className="date-box">
        <h3>오늘은 📅</h3>
        <h1>{new Date().toDateString()}</h1>
      </div>
    </div>
  );
}

export default Header;