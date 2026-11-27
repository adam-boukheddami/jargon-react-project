export default function loginButton({loading}: {loading: boolean}) {
    return (
        <button className="btn btn--primary" type="submit" disabled={loading}>
            {loading ? 'Connexion…' : 'Se connecter'}
        </button>
    )
}