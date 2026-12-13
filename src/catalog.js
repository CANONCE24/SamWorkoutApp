import source from "./data/catalog.json";
import { steps } from "./coaching";
export { photos } from "./data/images";
const ids = ["squat", "push", "row", "bridge", "press", "calf"];
const coaching = {
  Bodyweight_Squat: {
    setup:
      "Feet about shoulder-width apart, toes turned out slightly. Keep your full foot in contact with the floor.",
    breath: "Inhale and gently brace before you lower. Exhale as you stand.",
    avoid:
      "Do not force a deeper squat by lifting your heels or rounding your lower back.",
    easier:
      "Hold a stable support, or squat to a bench that lets you stand back up comfortably.",
    tempo: "3 sec down · brief pause · 1 sec up",
    load: "Bodyweight. Add resistance only after the movement feels controlled.",
  },
  Pushups: {
    setup:
      "Hands just wider than shoulders. Brace your abdomen and glutes, forming a straight line from head to heels.",
    breath: "Inhale as you lower. Exhale while pushing the floor away.",
    avoid: "Do not let your hips sag or flare your elbows directly sideways.",
    easier:
      "Place hands on a stable bench or wall and keep the same straight body line.",
    tempo: "2 sec down · 1 sec up",
    load: "Bodyweight. Start with an incline if floor push-ups are too difficult.",
  },
  Seated_Cable_Rows: {
    setup:
      "Set a light load. Sit tall with feet supported and knees slightly bent. Grip the handle without rounding your back.",
    breath: "Exhale as you pull; inhale as you let your arms extend.",
    avoid:
      "Do not rock your torso to move the weight or shrug your shoulders up.",
    easier:
      "Reduce the load and shorten the reach if you cannot keep your back neutral.",
    tempo: "1 sec pull · 1 sec squeeze · 2 sec return",
    load: "Choose a weight that leaves 2–3 good reps in reserve.",
  },
  Butt_Lift_Bridge: {
    setup:
      "Lie on your back, knees bent and feet flat about hip-width apart. Keep arms alongside you.",
    breath: "Exhale as your hips rise. Inhale on the way down.",
    avoid: "Do not push your hips so high that your lower back arches.",
    easier: "Lift through a smaller comfortable range, without adding weight.",
    tempo: "2 sec lift · 1 sec squeeze · 2 sec lower",
    load: "Bodyweight is enough to start. Feel the effort in your glutes.",
  },
  Dumbbell_Shoulder_Press: {
    setup:
      "Sit with your back supported. Hold light dumbbells around shoulder height, wrists above elbows.",
    breath: "Exhale as you press. Inhale as the weights come down.",
    avoid:
      "Do not arch your back, slam the dumbbells together, or force a painful range.",
    easier:
      "Use lighter dumbbells and a comfortable grip. Ask staff to check the bench setup.",
    tempo: "1 sec press · 2 sec lower",
    load: "Start light. The last rep should look like the first.",
  },
  Standing_Calf_Raises: {
    setup:
      "Adjust the shoulder pads to your height and start with a light load. Keep the balls of your feet supported.",
    breath: "Exhale while lifting your heels. Inhale while lowering.",
    avoid: "Do not bounce at the bottom or lock your knees forcefully.",
    easier: "Use bodyweight on the floor, holding a stable support.",
    tempo: "2 sec lift · 1 sec hold · 2 sec lower",
    load: "Start with bodyweight or the lightest comfortable machine setting.",
  },
  Plank: {
    setup:
      "Elbows under your shoulders, forearms on the floor. Extend your legs, or lower your knees for support.",
    breath:
      "Breathe normally throughout the hold. Stop before you need to strain or hold your breath.",
    avoid:
      "Avoid letting your lower back sag or lifting your hips high. End the hold when your position changes.",
    easier: "Keep your knees on the floor and shorten the hold.",
    tempo: "Static hold · 20–30 seconds",
    load: "Bodyweight only. Focus on a stable position, not a long hold.",
  },
};
export const library = source.map((e, i) => ({
  ...e,
  id: ids[i] || e.id,
  sourceId: e.id,
  name: i === 1 ? "Push-up" : i === 3 ? "Glute bridge" : e.name,
  muscle: e.primaryMuscles.join(" · "),
  reps: i === 11 ? "20–30 sec" : "8–12 reps",
  cues: steps[e.id] || e.instructions,
  ...(coaching[e.id] || {
    setup: steps[e.id][0],
    breath:
      "Keep breathing throughout. Exhale through the effort; avoid holding your breath.",
    avoid:
      "Use a comfortable range and control the return. Stop if the movement causes pain.",
    easier: "Reduce the load or range and ask gym staff to check your setup.",
    tempo: "Controlled lift · slow return",
    load: "Choose a load that leaves 2–3 controlled repetitions in reserve.",
  }),
}));
export const findExercise = (id) =>
  library.find((e) => e.id === id) || library[0];
