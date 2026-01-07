import { useSelector } from 'react-redux';

export default function FactoryDashboard() {
    const factories = useSelector((state) => state.factory);

    return (
        <div>
            <h2>Factories</h2>
            <table aria-label="Factories table" border="1" cellPadding="8">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Capacity</th>
                        <th>Location</th>
                    </tr>
                </thead>
                <tbody>
                    {factories.map((f) => (
                        <tr key={f.id}>
                            <td>{f.id}</td>
                            <td>{f.name}</td>
                            <td>{f.capacity}</td>
                            <td>{f.location}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
