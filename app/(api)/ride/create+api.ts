import { neon } from '@neondatabase/serverless';

// Endpoint pour créer une nouvelle course
export async function POST(request: Request) {
  try {
    // Récupération des données de la requête
    const body = await request.json();
    const {
      origin_address,
      destination_address,
      origin_latitude,
      origin_longitude,
      destination_latitude,
      destination_longitude,
      ride_time,
      fare_price,
      payment_status,
      driver_id,
      user_id,
    } = body;

    // Vérification des champs requis
    if (
      !origin_address ||
      !destination_address ||
      !origin_latitude ||
      !origin_longitude ||
      !destination_latitude ||
      !destination_longitude ||
      !ride_time ||
      !fare_price ||
      !payment_status ||
      !driver_id ||
      !user_id
    ) {
      return Response.json({ error: 'Champs requis manquants' }, { status: 400 });
    }

    // Initialisation de la connexion à la base de données
    const sql = neon(`${process.env.DATABASE_URL}`);

    // Insertion de la nouvelle course dans la base de données
    const response = await sql`
      INSERT INTO rides (
          origin_address,
          destination_address,
          origin_latitude,
          origin_longitude,
          destination_latitude,
          destination_longitude,
          ride_time,
          fare_price,
          payment_status,
          driver_id,
          user_id
      ) VALUES (
          ${origin_address},
          ${destination_address},
          ${origin_latitude},
          ${origin_longitude},
          ${destination_latitude},
          ${destination_longitude},
          ${ride_time},
          ${fare_price},
          ${payment_status},
          ${driver_id},
          ${user_id}
      )
      RETURNING *;
    `;

    // Retour de la course créée avec succès
    return Response.json({ data: response[0] }, { status: 201 });
  } catch (error) {
    // Gestion des erreurs d'insertion
    console.error('Erreur lors de l\'insertion des données de course :', error);
    return Response.json({ error: 'Erreur interne du serveur' }, { status: 500 });
  }
}
