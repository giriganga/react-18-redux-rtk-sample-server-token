import { Profiler } from 'react';
import { useGetUsersQuery } from '../../app/api';

export default function ProductsList() {
    const { data: users, error, isLoading } = useGetUsersQuery();

    const onRenderCallback = (
        id, // the Profiler id
        phase, // "mount" or "update"
        actualDuration, // time spent rendering
        baseDuration,
        startTime,
        commitTime,
        interactions
    ) => {
        console.log(`Profiler [${id}] - ${phase} took ${actualDuration}ms`);
    };

    if (isLoading) return <p>Loading products...</p>;
    if (error) return <p>Error loading products</p>;

    const products = users.map((u) => ({
        id: u.id,
        name: u.name,
        category: u.company.bs,
        price: u.id * 100,
    }));

    return (
        <Profiler id="ProductsList" onRender={onRenderCallback}>
            <div>
                <h2>Products (API Driven)</h2>
                <table aria-label="Products table" border="1" cellPadding="8">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Category (Company BS)</th>
                            <th>Price (₹)</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((p) => (
                            <tr key={p.id}>
                                <td>{p.id}</td>
                                <td>{p.name}</td>
                                <td>{p.category}</td>
                                <td>{p.price}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </Profiler>
    );
}
