import "./index.css"

function Button({ label }) {
  return <button>{label}</button>
}

function Card({ name, surname, avatar, link }) {
  return <div className="card">
    <div className="card-info">
     <img src={avatar} alt="" />
     <div className="card-text">
      <h4>{name}</h4>
      <p>{surname}</p>
      <a href={link}>GitHub Link</a> 
     </div> 
     
    </div>
    
  </div>
}

function App() {
  return <div className="cards">
    <Card name="John" surname="Doe" avatar="https://img.freepik.com/free-psd/3d-illustration-human-avatar-profile_23-2150671138.jpg?semt=ais_hybrid&w=740&q=80" link="https://github.com/isHardCoded" />
    <Card name="Tom" surname="Doe" avatar="https://img.freepik.com/free-psd/3d-illustration-with-online-avatar_23-2151303095.jpg?semt=ais_hybrid&w=740&q=80" link="https://github.com/isHardCoded" />
  </div>
}

export default App