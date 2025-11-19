
import "../App.css"

const Dashboard = () => {
    const cards = [
        { title: "Projects", value: 18, completed: 2 },
        { title: "Projects", value: 18, completed: 2 },
        { title: "Projects", value: 18, completed: 2 },
        { title: "Projects", value: 18, completed: 2 },
        { title: "Projects", value: 18, completed: 2 },
        { title: "Projects", value: 18, completed: 2 },


    ];

    const projects = [
        { name: "Dropbox Design System", hours: 34, priority: "Medium", members: 6 },
        { name: "Dropbox Design System", hours: 34, priority: "Medium", members: 6 },
        { name: "Dropbox Design System", hours: 34, priority: "Medium", members: 6 },
        { name: "Dropbox Design System", hours: 34, priority: "High", members: 6 },
        { name: "Dropbox Design System", hours: 34, priority: "Medium", members: 6 },
        { name: "Dropbox Design System", hours: 34, priority: "Medium", members: 6 },
        { name: "Dropbox Design System", hours: 34, priority: "Medium", members: 6 },
        { name: "Dropbox Design System", hours: 34, priority: "High", members: 6 },
        { name: "Dropbox Design System", hours: 34, priority: "Medium", members: 6 },
        { name: "Dropbox Design System", hours: 34, priority: "Medium", members: 6 },
        { name: "Dropbox Design System", hours: 34, priority: "Medium", members: 6 },
        { name: "Dropbox Design System", hours: 34, priority: "Medium", members: 6 },
    ];

    return (

        <div className="d-flex dashboard-container">
            <aside className="bg-dark text-white p-3 sidebar h-100 z-1">
                <h4 className="text-white mb-4">Dash UI</h4>

                <ul className="list-unstyled">
                    <li className="mb-3">
                        <a className="text-white text-decoration-none" href="#">
                            <i className="me-2"></i> Dashboard
                        </a>
                    </li>
                    <li className="mb-3">
                        <a className="text-white text-decoration-none" href="#">
                            <i className="me-2"></i> Pages
                        </a>
                    </li>
                    <li className="mb-3">
                        <a className="text-white text-decoration-none" href="#">
                            <i className="me-2"></i> Authentication
                        </a>
                    </li>
                    <li className="mb-3">
                        <a className="text-white text-decoration-none" href="#">
                            <i className="me-2"></i> Layouts
                        </a>
                    </li>
                    <li className="mb-3">
                        <a className="text-white text-decoration-none" href="#">
                            <i className="me-2"></i> Components
                        </a>
                    </li>
                </ul>
            </aside>


            <main className="flex-grow-1  mx-5 px-4 main-content">
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h3>Projects</h3>
                    <input type="text" className="form-control w-25" placeholder="Search..." />
                </div>
                <div className="row mb-4">
                    {cards.map((card, key) => (
                        <div key={key} className="col-md-3">
                            <div className="card shadow-sm mb-3">
                                <div className="card-body">
                                    <div className="d-flex justify-content-between align-items-center">
                                        <h5>{card.title}</h5>
                                        <i className={`${card.icon} fs-3 text-primary`}></i>
                                    </div>
                                    <h2 className="mt-3">{card.value}</h2>
                                    <small className="text-muted">{card.completed} Completed</small>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="card shadow-sm">
                    <div className="card-header bg-white">
                        <h5 className="mb-0">Active Projects</h5>
                    </div>

                    <div className="table-responsive">
                        <table className="table mb-0">
                            <thead>
                                <tr>
                                    <th>Project Name</th>
                                    <th>Hours</th>
                                    <th>Priority</th>
                                    <th>Members</th>
                                </tr>
                            </thead>
                            <tbody>
                                {projects.map((p, i) => (
                                    <tr key={i}>
                                        <td>{p.name}</td>
                                        <td>{p.hours}</td>
                                        <td>
                                            <span
                                                className={`badge ${p.priority === "High"
                                                    ? "bg-danger"
                                                    : "bg-success"
                                                    }`}
                                            > {p.priority}
                                            </span>
                                        </td>
                                        <td>
                                            {Array.from({ length: p.members }).map((_, id) => (
                                                <span
                                                    key={id} className=" members rounded-circle bg-secondary text-white d-inline-flex justify-content-center align-items-center me-1"
                                                >
                                                    M
                                                </span>
                                            ))}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                </div>
            </main>
        </div>
    );
};

export default Dashboard;
