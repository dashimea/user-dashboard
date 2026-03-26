import './UserCard.css';

export const UserCard = ({ user }) => {
    return (
        <div className="user-card">
            <img
                className="user-card__image"
                src={user.image}
                alt={`${user.firstName} ${user.lastName}`}
            />
            <div className="user-card__info">
                <h3 className="user-card__name">
                    {user.firstName} {user.lastName}
                </h3>
                <p className="user-card__meta">Age: {user.age}</p>
                <p className="user-card__meta">Email: {user.email}</p>
            </div>
        </div>
    );
};