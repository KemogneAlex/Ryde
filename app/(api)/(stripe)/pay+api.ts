import { Stripe } from 'stripe';

// Initialisation du client Stripe avec la clé secrète
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(request: Request) {
  try {
    // Récupération des données de la requête
    const body = await request.json();
    const { payment_method_id, payment_intent_id, customer_id, client_secret } = body;

    // Vérification des champs requis
    if (!payment_method_id || !payment_intent_id || !customer_id) {
      return new Response(JSON.stringify({ error: 'Champs requis manquants' }), {
        status: 400,
      });
    }

    // Attacher la méthode de paiement au client
    const paymentMethod = await stripe.paymentMethods.attach(payment_method_id, {
      customer: customer_id,
    });

    // Confirmer le paiement
    const result = await stripe.paymentIntents.confirm(payment_intent_id, {
      payment_method: paymentMethod.id,
    });

    // Retour de la réponse en cas de succès
    return new Response(
      JSON.stringify({
        success: true,
        message: 'Paiement effectué avec succès',
        result: result,
      }),
    );
  } catch (error) {
    // Gestion des erreurs
    console.error('Erreur lors du paiement :', error);
    return new Response(JSON.stringify({ error: 'Erreur interne du serveur' }), {
      status: 500,
    });
  }
}
