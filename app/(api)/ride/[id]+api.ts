import { neon } from '@neondatabase/serverless';

// Endpoint pour récupérer les courses d'un utilisateur spécifique
export async function GET(request: Request, { id }: { id: string }) {
  // Vérification de la présence de l'ID utilisateur
  if (!id) return Response.json({ error: 'Champs requis manquants' }, { status: 400 });

  try {
    // Initialisation de la connexion à la base de données
    const sql = neon(`${process.env.DATABASE_URL}`);

    // Requête pour récupérer les courses avec les informations du conducteur
    const response = await sql`
        SELECT
            rides.ride_id,
            rides.origin_address,
            rides.destination_address,
            rides.origin_latitude,
            rides.origin_longitude,
            rides.destination_latitude,
            rides.destination_longitude,
            rides.ride_time,
            rides.fare_price,
            rides.payment_status,
            rides.created_at,
            'driver', json_build_object(
                'driver_id', drivers.id,
                'first_name', drivers.first_name,
                'last_name', drivers.last_name,
                'profile_image_url', drivers.profile_image_url,
                'car_image_url', drivers.car_image_url,
                'car_seats', drivers.car_seats,
                'rating', drivers.rating
            ) AS driver
        FROM
            rides
        INNER JOIN
            drivers ON rides.driver_id = drivers.id
        WHERE
            rides.user_id = ${id}
        ORDER BY
            rides.created_at DESC;
    `;

    // Retour des données des courses
    return Response.json({ data: response });
  } catch (error) {
    // Gestion des erreurs de récupération
    console.error('Erreur lors de la récupération des courses récentes :', error);
    return Response.json({ error: 'Erreur interne du serveur' }, { status: 500 });
  }
}
