import { Stripe } from 'stripe';

// Initialisation du client Stripe avec la clé secrète
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(request: Request) {
  // Récupération des données de la requête
  const body = await request.json();
  const { name, email, amount } = body;

  // Vérification des champs requis
  if (!name || !email || !amount) {
    return new Response(JSON.stringify({ error: 'Champs requis manquants' }), {
      status: 400,
    });
  }

  // Recherche d'un client existant
  let customer;
  const doesCustomerExist = await stripe.customers.list({
    email,
  });

  if (doesCustomerExist.data.length > 0) {
    // Client existant trouvé
    customer = doesCustomerExist.data[0];
  } else {
    // Création d'un nouveau client
    const newCustomer = await stripe.customers.create({
      name,
      email,
    });

    customer = newCustomer;
  }

  // Création d'une clé éphémère pour le client
  const ephemeralKey = await stripe.ephemeralKeys.create(
    { customer: customer.id },
    { apiVersion: '2025-09-30.clover' }, // Version actuelle de l'API Stripe
  );

  // Création de l'intention de paiement
  const paymentIntent = await stripe.paymentIntents.create({
    amount: parseInt(amount) * 100, // Conversion en centimes
    currency: 'eur', // Changé de usd à eur pour correspondre à la configuration
    customer: customer.id,
    automatic_payment_methods: {
      enabled: true,
      allow_redirects: 'never',
    },
  });

  // Retour de la réponse avec les données créées
  return new Response(
    JSON.stringify({
      paymentIntent: paymentIntent,
      ephemeralKey: ephemeralKey,
      customer: customer.id,
    }),
  );
}
