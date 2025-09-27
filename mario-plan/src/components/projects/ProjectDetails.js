import React from 'react'
import { useParams } from 'react-router-dom'

const ProjectDetails = (props) => {

    const { id } = useParams();

  return (
    <div className='container section project-details'>
    <div className='card z-depth-0'>
        <div className='card-content'>
            <span className='card-title'>Project Title{id}</span>
            <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Distinctio delectus optio, rerum ut cumque possimus hic placeat facere labore commodi illo,
                 amet reiciendis non sunt, corporis accusantium pariatur. Illum, eum.</p>
        </div>
        <div className='card-action gret lighten-4 grey-text'>
            <div>Posted by bkaby pkayah</div>
            <div>2nd September, 2am</div>
        </div>
    </div>
    </div>
  )
}

export default ProjectDetails
