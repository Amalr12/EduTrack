import React from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'


function LandingPage() {
  return (
    <>
    <Header/>
    <div className='h-full'>
        <section className="hero-section  bg-light  ">
        <div className="hero-overlay transparent">
          <h1 className="mb-3 text-6xl font-bold text-gray-950" style={{ fontStyle: "normal" }}>EduTrack</h1>
          <p className="mb-4">Student Management System</p>
         
          
        </div>
        <h1 className=''>
          
        </h1>
      </section>
    </div>
    <div className='grid md:grid-cols-2 gap-8 p-10 mt-10'>
     <div>
       <h1 className='text-4xl text-gray-950 font-bold'>Why EduTrack !!!</h1>
       <p className='text-justify mt-5'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ducimus ea doloremque quia repudiandae consequuntur ex molestias, tempore magnam mollitia nihil ipsa. Itaque sunt tempore quae tempora aut, distinctio harum asperiores veritatis laboriosam laborum culpa iste molestias repellendus voluptates vitae. Impedit voluptatibus dignissimos placeat voluptas quis officiis optio eum magni minus, accusamus voluptate rerum blanditiis quas quia assumenda iure enim! Voluptatibus iure sapiente consequuntur maxime architecto voluptas reprehenderit. Odit provident numquam pariatur inventore unde. Eos facilis, necessitatibus et, laboriosam cupiditate blanditiis facere at odio, provident inventore dolorem reprehenderit aspernatur quod ex assumenda. Temporibus a porro dignissimos expedita dolorum cupiditate nisi tenetur?</p>
     </div>
      <img src="https://wpschoolpress.com/wp-content/uploads/2023/03/student-management-system.png" alt="" />
    </div>

    <div className='grid md:grid-cols-3 gap-4 p-10'>
      <div className='text-center bg-gray-900 text-white p-5 rounded'>
        <h1 className='text-2xl font-bold '>Student Management</h1>
        <p className='text-justify mt-5'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Recusandae consequuntur omnis nobis suscipit exercitationem id officiis laborum facere blanditiis eaque commodi excepturi, aperiam fugit, vero nulla fugiat voluptates soluta necessitatibus.</p>
      </div>
      <div className='text-center bg-gray-900 text-white p-5 rounded'>
        <h1 className='text-2xl font-bold'>Teachers Management</h1>
        <p  className='text-justify mt-5'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Culpa alias dolorem vero vel iusto ex aut quaerat voluptatem, totam voluptas praesentium repellendus quas doloremque provident quasi voluptatum ad perspiciatis quam!</p>
      </div>
      <div className='text-center bg-gray-900 text-white p-5 rounded'>
        <h1 className='text-2xl font-bold'>Event With Style</h1>
        <p  className='text-justify mt-5'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quos sed culpa id quis qui, amet in accusamus ex reiciendis adipisci. Sequi accusantium beatae in molestiae magnam repellendus neque nisi corrupti.</p>
      </div>
    </div>
    <Footer/>
    </>
  )
}

export default LandingPage