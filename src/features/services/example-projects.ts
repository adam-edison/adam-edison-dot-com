import type { Statistic } from '@/features/home/home-data';

export interface ExampleProject {
  kind: string;
  summary: string;
  changes: string[];
  beforeCode: string;
  afterCode: string;
  statistics: Statistic[];
}

// The apps, the code, and the numbers are made up. Each one shows the kind of work that a project delivers.
export const exampleProjects: ExampleProject[] = [
  {
    kind: 'Sign-up and login',
    summary: 'A sign-up form stored each password as plain text, and the login hung on a wrong password.',
    changes: [
      'Passwords are stored as hashes, so a database leak does not expose them.',
      'A wrong email or password gets a clear error instead of a request that never ends.',
      'The login returns a session token instead of the user id, which anyone could guess.'
    ],
    beforeCode: `app.post('/signup', async (req, res) => {
  const { email, password } = req.body;
  await db.users.insert({ email, password });
  res.json({ ok: true });
});

app.post('/login', async (req, res) => {
  const user = await db.users.findOne({ email: req.body.email });
  if (user.password === req.body.password) {
    res.json({ token: user.id });
  }
});`,
    afterCode: `app.post('/signup', async (req, res) => {
  const { email, password } = signUpSchema.parse(req.body);
  const passwordHash = await bcrypt.hash(password, 12);
  await db.users.insert({ email, passwordHash });
  res.status(201).end();
});

app.post('/login', async (req, res) => {
  const { email, password } = loginSchema.parse(req.body);
  const user = await db.users.findOne({ email });
  const hash = user?.passwordHash ?? DUMMY_HASH;
  const matches = await bcrypt.compare(password, hash);
  if (!user || !matches) {
    return res.status(401).json({ error: 'Wrong email or password' });
  }
  res.json({ token: await createSessionToken(user.id) });
});`,
    statistics: [
      { value: '6', label: 'behaviors fixed' },
      { value: '24', label: 'tests added' },
      { value: '4', label: 'bugs fixed' },
      { value: '2', label: 'bugs caught by the new tests' }
    ]
  },
  {
    kind: 'Online store checkout',
    summary: 'The checkout trusted the total that the browser sent, and a retry charged the card twice.',
    changes: [
      'The server prices the cart, so a buyer cannot change the total in the browser.',
      'An idempotency key makes a retried payment charge the card only once.',
      'The order saves the payment id, so a refund finds the right charge.'
    ],
    beforeCode: `app.post('/checkout', async (req, res) => {
  const { items, total, card } = req.body;
  await stripe.charges.create({ amount: total, source: card });
  await db.orders.insert({ items, total });
  res.json({ ok: true });
});`,
    afterCode: `app.post('/checkout', async (req, res) => {
  const { cartId, paymentMethodId } = checkoutSchema.parse(req.body);
  const cart = await db.carts.findForUser(cartId, req.user.id);
  const total = priceCart(cart.items);
  const payment = await stripe.paymentIntents.create(
    { amount: total, currency: 'usd', payment_method: paymentMethodId, confirm: true },
    { idempotencyKey: \`checkout-\${cart.id}\` }
  );
  await db.orders.insert({ cartId: cart.id, total, paymentId: payment.id });
  res.status(201).json({ orderId: cart.id });
});`,
    statistics: [
      { value: '8', label: 'behaviors fixed' },
      { value: '31', label: 'tests added' },
      { value: '5', label: 'bugs fixed' },
      { value: '3', label: 'bugs caught by the new tests' }
    ]
  },
  {
    kind: 'Booking app',
    summary: 'Any signed-in user could read or change any booking by changing the id in the URL.',
    changes: [
      'Each query checks that the booking belongs to the signed-in user.',
      'An update accepts only the fields that a user may change, not the owner or the price.',
      'A booking that does not exist gets a 404 instead of an empty success.'
    ],
    beforeCode: `app.get('/bookings/:id', async (req, res) => {
  const booking = await db.bookings.findById(req.params.id);
  res.json(booking);
});

app.put('/bookings/:id', async (req, res) => {
  await db.bookings.update(req.params.id, req.body);
  res.json({ ok: true });
});`,
    afterCode: `app.get('/bookings/:id', async (req, res) => {
  const booking = await db.bookings.findForUser(req.params.id, req.user.id);
  if (!booking) {
    return res.status(404).end();
  }
  res.json(booking);
});

app.put('/bookings/:id', async (req, res) => {
  const changes = bookingChangesSchema.parse(req.body);
  const booking = await db.bookings.updateForUser(req.params.id, req.user.id, changes);
  if (!booking) {
    return res.status(404).end();
  }
  res.json(booking);
});`,
    statistics: [
      { value: '5', label: 'behaviors fixed' },
      { value: '18', label: 'tests added' },
      { value: '3', label: 'bugs fixed' },
      { value: '2', label: 'bugs caught by the new tests' }
    ]
  },
  {
    kind: 'Game high scores',
    summary: "A player could type in any high score, and any player could delete another player's score.",
    changes: [
      'The server scores each finished game, so a player cannot send a made-up score.',
      'A finished game counts once, so a replayed request does not add a second score.',
      'Only an admin can delete a score.'
    ],
    beforeCode: `app.post('/scores', async (req, res) => {
  await db.scores.insert({ player: req.body.player, score: req.body.score });
  res.json({ ok: true });
});

app.delete('/scores/:id', async (req, res) => {
  await db.scores.delete(req.params.id);
  res.json({ ok: true });
});`,
    afterCode: `app.post('/games/:gameId/finish', async (req, res) => {
  const game = await db.games.findForPlayer(req.params.gameId, req.user.id);
  if (!game || game.finishedAt) {
    return res.status(409).end();
  }
  const score = scoreGame(game.moves);
  await db.games.finish(game.id, score);
  res.status(201).json({ score });
});

app.delete('/scores/:id', requireRole('admin'), async (req, res) => {
  await db.scores.delete(req.params.id);
  res.status(204).end();
});`,
    statistics: [
      { value: '4', label: 'behaviors fixed' },
      { value: '15', label: 'tests added' },
      { value: '3', label: 'bugs fixed' },
      { value: '2', label: 'bugs caught by the new tests' }
    ]
  }
];
