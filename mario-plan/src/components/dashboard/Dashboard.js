import React, { Component } from 'react'
import Notifications from './Notifications'
import ProjectList from '../projects/ProjectList'
import { connect } from 'react-redux'
import { fetchProjects } from '../../store/actions/projectActions';
// import { firestoreConnect } from 'react-redux-firebase'
// import { compose } from 'redux'
// import { collection } from 'firebase/firestore'

class Dashboard extends Component {
componentDidMount() {
    this.props.fetchProjects();
  }
    

    render() {

        // const { projects, loading } = this.props;

        const { projects } = this.props
        return(
            <div className='dashboard container'>
                <div className='row'>
                    <div className='col s12 m6'>
                        <ProjectList projects={projects} />
                    </div>
                    <div className='col s12 m5 offset-m1'>
                        <Notifications />
                    </div>
                </div>
            </div>
        )
    }
}

const mapStateToProps = (state) => {
    return {
        // projects: state.project.projects
        projects: state.project.projects
    }
}

export default connect(mapStateToProps, {fetchProjects})(Dashboard)
