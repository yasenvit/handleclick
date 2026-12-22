import React, { Component } from 'react'
import { Link } from 'react-router-dom'
import { AccountTree, BarChart } from '@material-ui/icons'
import '../styles/Gallery.css'

export default class Home extends Component {
    constructor(props) {
        super(props)
        this.state = {
            tools: [
                {
                    id: 'fishbone',
                    title: 'Fishbone Diagram',
                    description: 'Create and analyze Fishbone (Ishikawa) diagrams for root cause analysis',
                    icon: AccountTree,
                    path: '/fishbone-diagram',
                    color: '#556cd6'
                },
                {
                    id: 'chart',
                    title: 'Chart Builder',
                    description: 'Build and visualize data-driven charts and graphs',
                    icon: BarChart,
                    path: '/chart',
                    color: '#ff7043'
                }
            ]
        }
    }

    render() {
        return (
            <div className="home">
                <div className="gallery-header">
                    <h1>Tools</h1>
                    <p>Select a tool to get started</p>
                </div>
                <div className="gallery-grid">
                    {this.state.tools.map(tool => {
                        const IconComponent = tool.icon
                        return (
                            <Link key={tool.id} to={tool.path} className="gallery-card-link">
                                <div className="gallery-card" style={{ '--accent-color': tool.color }}>
                                    <div className="card-icon">
                                        <IconComponent />
                                    </div>
                                    <h2 className="card-title">{tool.title}</h2>
                                    <p className="card-description">{tool.description}</p>
                                    <div className="card-cta">Explore →</div>
                                </div>
                            </Link>
                        )
                    })}
                </div>
            </div>
        )
    }
}
