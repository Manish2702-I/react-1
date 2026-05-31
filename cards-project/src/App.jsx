import React from 'react'
import Cards from './components/Cards'

const App = () => {
  const empdetails = [
     {
      companyLogo: "https://i.pinimg.com/originals/01/ca/da/01cada77a0a7d326d85b7969fe26a728.jpg",
      companyName: "Amazon",
      joiningdate: "3 days ago",
      post: "Frontend Developer",
      employtype: "Full-time",
      level: "Junior-level",
      salary: "$140/hr",
      location: "californiya, America"
    },
    {
      companyLogo: "https://www.freepnglogos.com/uploads/google-logo-png/google-logo-png-google-icon-logo-png-transparent-svg-vector-bie-supply-14.png",
      companyName: "Google",
      joiningdate: "5 days ago",
      post: "Backend Developer",
      employtype: "part-time",
      level: "senior-level",
      salary: "$120/hr",
      location: "Tokyo, Japan"
    }
  ]
  return (
    <div className='boss'>
      {empdetails.map(function(items,index){
        return <div>
          <Cards logo={items.companyLogo} name={items.companyName} date={items.joiningdate} post={items.post} type={items.employtype} level={items.level} salary={items.salary} location={items.location} />
        </div>
      })}
    </div>
  )
}

export default App
