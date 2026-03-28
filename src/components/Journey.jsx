const data = [
{
age:"Age 8",
title:"First Encounter",
desc:"Introduced to drums"
},
{
age:"Age 12",
title:"Rekindled Passion",
desc:"Received first drum kit"
},
{
age:"Age 15",
title:"First Band",
desc:"Started performing"
},
{
age:"2018+",
title:"Expanding Horizons",
desc:"Collaborated with multiple artists"
}
]

const Journey = () => {
  return (
    <section id="journey" className="section">

      <h2 className="center">
        THE JOURNEY
      </h2>

      <div className="timeline">

        {data.map((item,i)=>(
          <div key={i} className="timeline-card">
            <small>{item.age}</small>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}

      </div>

    </section>
  )
}

export default Journey