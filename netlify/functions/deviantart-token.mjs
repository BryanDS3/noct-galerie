// Échange le code DeviantArt contre un token et récupère le profil, côté serveur
// (DeviantArt refuse ces deux appels directement depuis le navigateur : CORS).
export default async (req) => {
    let body;
    try {
        body = await req.json();
    } catch {
        return Response.json({ error: 'invalid_json' }, { status: 400 });
    }

    const { code, code_verifier, redirect_uri } = body;
    if (!code || !code_verifier || !redirect_uri) {
        return Response.json({ error: 'missing_params' }, { status: 400 });
    }

    try {
        const tokenRes = await fetch('https://www.deviantart.com/oauth2/token', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: new URLSearchParams({
                grant_type: 'authorization_code',
                client_id: '85978',
                code,
                redirect_uri,
                code_verifier
            })
        });
        const tokenData = await tokenRes.json();
        if (!tokenData.access_token) {
            return Response.json({ error: 'token_exchange_failed', details: tokenData }, { status: 400 });
        }

        const userRes = await fetch('https://www.deviantart.com/api/v1/oauth2/user/whoami', {
            headers: { Authorization: `Bearer ${tokenData.access_token}` }
        });
        const user = await userRes.json();
        if (!userRes.ok) {
            return Response.json({ error: 'whoami_failed', details: user }, { status: 400 });
        }

        return Response.json({ username: user.username, usericon: user.usericon });
    } catch (err) {
        return Response.json({ error: 'server_error', message: String(err) }, { status: 500 });
    }
};

export const config = {
    path: '/api/deviantart-token'
};
