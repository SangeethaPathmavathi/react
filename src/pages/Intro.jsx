import React from 'react'

const Intro = () => {

    let name='sangeetha'


    let age=21

    let isActive=true

    let colors=['red','orange','purple','blue','pink']

    let student={
        id:1,
        name:'sangeetha',
        dept:'it'
    }

const tamilMovies = [
  {
    movie: "Baasha",
    year: 1995,
    actor: "Rajinikanth",
    heroine: "Nagma",
    music: "Deva"
  },
  {
    movie: "Ghajini",
    year: 2005,
    actor: "Suriya",
    heroine: "Asin",
    music: "Harris Jayaraj"
  },
  {
    movie: "Mersal",
    year: 2017,
    actor: "Vijay",
    heroine: "Samantha / Kajal Aggarwal / Nithya Menen",
    music: "A. R. Rahman"
  },
  {
    movie: "Alaipayuthey",
    year: 2000,
    actor: "Madhavan",
    heroine: "Shalini",
    music: "A. R. Rahman"
  },
  {
    movie: "Anniyan",
    year: 2005,
    actor: "Vikram",
    heroine: "Sadha",
    music: "Harris Jayaraj"
  },
  {
    movie: "Enthiran",
    year: 2010,
    actor: "Rajinikanth",
    heroine: "Aishwarya Rai",
    music: "A. R. Rahman"
  },
  {
    movie: "Vinnaithaandi Varuvaayaa",
    year: 2010,
    actor: "Silambarasan",
    heroine: "Trisha",
    music: "A. R. Rahman"
  },
  {
    movie: "Asuran",
    year: 2019,
    actor: "Dhanush",
    heroine: "Manju Warrier",
    music: "G. V. Prakash Kumar"
  },
  {
    movie: "Master",
    year: 2021,
    actor: "Vijay",
    heroine: "Malavika Mohanan",
    music: "Anirudh Ravichander"
  },
  {
    movie: "Kaithi",
    year: 2019,
    actor: "Karthi",
    heroine: "—",
    music: "Sam C. S."
  }
];



  return (
    <div style={{backgroundColor:isActive?'grey':'powderblue' }}>
      <h1>intro pagee</h1>

      <p>hello {name} and her age is {age}</p>

      <p>{name.length}</p>



<p>{isActive ? 'premium user' : 'guest'}</p>



{

    isActive  ? <div>

        <h1>sangeetha</h1>
        <p>demo text</p>
    </div> :
    <div>
        <p>this is subash</p>
        <button>contact</button>
    </div>
}


{
    isActive && <button>Logout</button>
}

{
    colors.map((clr)=><button style={{ backgroundColor:clr }}>{clr}</button>)
}

<select>

    {
        [1,2,3,4,5,6,7,8,9,10].map((num)=><option>{num}</option>)
    }
</select>


<p>{student.id}</p>
<p>{student.name}</p>


{
    tamilMovies.map((movie)=><div style={{ width:'100px',border:'1px solid red', margin:'10px',padding:'10px'}}>
        <h1>{movie.movie}</h1>
        <p>{movie.actor}</p>
        <p>{movie.year}</p>
        <button>watch now</button>

    </div>)
}
    </div>
  )
}

export default Intro
