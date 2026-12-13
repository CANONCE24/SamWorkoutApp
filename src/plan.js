export const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
export const defaults = { name: '', goal: 'Build strength', minutes: 45, days: [0, 2, 4], diet: 'Everything', level: 'New to the gym' };
export const exercises = [
  { id: 'squat', name: 'Bodyweight squat', muscle: 'Legs · Glutes', reps: '8–12 reps', motion: 'squat', cues: ['Stand with feet about shoulder-width apart.', 'Sit your hips back and bend your knees, keeping heels down.', 'Lower only as far as comfortable, then push through your feet to stand.'], tip: 'Keep your knees tracking in the direction of your toes.' },
  { id: 'push', name: 'Wall push-up', muscle: 'Chest · Triceps', reps: '8–12 reps', motion: 'push', cues: ['Place hands on a wall at chest height, slightly wider than shoulders.', 'Step back and keep a straight line from head to heels.', 'Bend elbows to bring your chest toward the wall; press away slowly.'], tip: 'Keep elbows angled gently back. Move closer to the wall to make it easier.' },
  { id: 'row', name: 'Seated cable row', muscle: 'Back · Biceps', reps: '10–12 reps', motion: 'row', cues: ['Choose a light weight and sit tall with feet on the supports.', 'Pull the handle toward your lower ribs with elbows close to your sides.', 'Return slowly without rounding your back or rocking your torso.'], tip: 'Ask gym staff to help adjust the machine before your first set.' },
  { id: 'bridge', name: 'Glute bridge', muscle: 'Glutes · Core', reps: '10–12 reps', motion: 'bridge', cues: ['Lie on your back with knees bent and feet flat, hip-width apart.', 'Gently brace your stomach and squeeze your glutes to lift your hips.', 'Stop when shoulders, hips, and knees form a line, then lower slowly.'], tip: 'Lift through your hips without arching your lower back.' },
  { id: 'press', name: 'Seated dumbbell press', muscle: 'Shoulders · Triceps', reps: '8–10 reps', motion: 'press', cues: ['Sit on a supported bench with light dumbbells at shoulder height.', 'Press upward through a comfortable range without locking your elbows.', 'Lower slowly, keeping your ribs down and back supported.'], tip: 'Start very light. Skip any movement that causes shoulder pain.' },
  { id: 'calf', name: 'Standing calf raise', muscle: 'Calves · Balance', reps: '12–15 reps', motion: 'calf', cues: ['Stand tall with feet hip-width apart and hold a stable support.', 'Lift your heels slowly, keeping weight over the balls of your feet.', 'Pause briefly and lower your heels with control.'], tip: 'Use a small, controlled range before increasing the height.' },
];
export function makePlan(profile) {
  let lastStrength = -10;
  let strengthCount = 0;
  const selected = [...profile.days].sort((a, b) => a - b);
  return DAYS.map((day, i) => {
    if (!selected.includes(i)) return { day, index: i, type: 'Rest', title: 'Recharge & recover', minutes: 0, exercises: [] };
    // Avoid consecutive strength days, including the Sunday-to-Monday boundary.
    const strength = i - lastStrength > 1 && strengthCount < 3 && !(i === 6 && selected.includes(0));
    if (!strength) return { day, index: i, type: 'Cardio', title: 'Move at your pace', minutes: profile.minutes, exercises: [] };
    lastStrength = i; strengthCount++;
    const count = profile.minutes === 20 ? 3 : profile.minutes === 30 ? 4 : 6;
    const order = strengthCount % 2 ? [0, 1, 2, 3, 4, 5] : [3, 2, 1, 0, 5, 4];
    return { day, index: i, type: 'Strength', title: `Full body ${strengthCount % 2 ? 'A' : 'B'}`, minutes: profile.minutes, sets: profile.level === 'Some experience' && profile.minutes >= 45 ? 3 : 2, exercises: order.slice(0, count).map(n => exercises[n]) };
  });
}
export const meals = {
  Everything: [
    ['Banana overnight oats', 'Oats, milk or fortified soy milk, banana, and chia seeds.', 'Mix oats and milk, refrigerate overnight, then add sliced banana.', 'Berry yogurt bowl', 'Plain yogurt, oats, berries, and seeds.'],
    ['Chicken & rice bowl', 'Chicken, brown rice, broccoli, carrots, and olive oil.', 'Cook chicken thoroughly; serve with rice and steamed vegetables.', 'Tuna & chickpea salad', 'Tuna, chickpeas, greens, tomatoes, and whole-grain bread.'],
    ['Salmon dinner plate', 'Salmon, sweet potato, and a generous side of greens.', 'Bake salmon until cooked through. Roast sweet potato and serve with greens.', 'Chicken vegetable soup', 'Chicken, mixed vegetables, beans, and whole-grain bread.'],
  ],
  Vegetarian: [
    ['Peanut butter banana oats', 'Oats, fortified soy milk, banana, and peanut butter.', 'Cook oats in soy milk, then top with banana and peanut butter.', 'Berry soy yogurt bowl', 'Fortified soy yogurt, berries, oats, and seeds.'],
    ['Chickpea rainbow bowl', 'Chickpeas, brown rice, cucumber, carrots, and tahini.', 'Rinse chickpeas, cook rice, and assemble with vegetables and tahini.', 'Lentil vegetable soup', 'Lentils, tomatoes, carrots, spinach, and whole-grain bread.'],
    ['Tofu vegetable stir-fry', 'Tofu, broccoli, bell peppers, and brown rice.', 'Pan-cook tofu, add vegetables, and serve with rice and a light soy sauce.', 'Bean & sweet potato bowl', 'Beans, roasted sweet potato, greens, and avocado.'],
  ],
  'Filipino-inspired': [
    ['Eggs, rice & fruit', 'Eggs, rice, sautéed tomatoes, and a banana.', 'Cook eggs to your liking; serve with rice, tomatoes, and fresh fruit.', 'Banana oatmeal', 'Oats, milk or fortified soy milk, banana, and seeds.'],
    ['Chicken tinola', 'Chicken, sayote or green papaya, malunggay, ginger, and rice.', 'Simmer chicken with ginger until cooked through; add vegetables and serve with rice.', 'Ginisang monggo', 'Mung beans, malunggay, tomatoes, tofu, and rice.'],
    ['Grilled fish & vegetables', 'Boneless fish, rice, steamed pechay, and tomato salad.', 'Cook fish thoroughly and serve with rice and generous vegetables.', 'Tofu adobo bowl', 'Tofu, vinegar, light soy sauce, rice, and sautéed vegetables.'],
  ],
};
export function localDate(date = new Date()) { return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`; }
