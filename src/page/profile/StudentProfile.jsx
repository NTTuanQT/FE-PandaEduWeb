import { LinearProgress } from "@mui/material";

export default function StudentProfile({ profile }) {
  return (
    <div>
      <h2>{profile.name} (Student)</h2>

      {profile.stats?.map((s, i) => (
        <div key={i}>
          <p>{s.category}</p>
          <LinearProgress
            value={(s.learned / s.total) * 100}
            variant="determinate"
          />
        </div>
      ))}
    </div>
  );
}