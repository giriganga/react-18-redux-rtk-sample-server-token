import { useSelector } from 'react-redux';

export default function BranchesList() {
    const branches = useSelector((state) => state.branches);

    return (
        <ul aria-label="Branches list">
            {branches.map((b) => (
                <li key={b.id}>{b.name} - {b.location}</li>
            ))}
        </ul>
    );
}
