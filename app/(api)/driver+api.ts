import { neon } from '@neondatabase/serverless';

// Endpoint pour récupérer tous les conducteurs
export async function GET(request: Request) {
  try {
    // Initialisation de la connexion à la base de données
    const sql = neon(`${process.env.DATABASE_URL}`);

    // Requête pour récupérer tous les conducteurs
    const response = await sql`SELECT * FROM drivers`;

    // Retour des données des conducteurs
    return Response.json({ data: response });
  } catch (error) {
    // Gestion des erreurs de récupération
    console.error('Erreur lors de la récupération des conducteurs :', error);
    return Response.json({ error: 'Erreur interne du serveur' }, { status: 500 });
  }
}
