import { useState } from "react";

interface JoinGroupFormProps {
  onJoin: (inviteCode: string) => void;
  isPending: boolean;
}

const JoinGroupForm: React.FC<JoinGroupFormProps> = ({ onJoin, isPending }) => {
  const [code, setCode] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // `required` accepts spaces, so check what is left after trimming.
    const inviteCode = code.trim().toUpperCase();
    if (inviteCode) onJoin(inviteCode);
  };

  return (
    <form className="chat-form" onSubmit={handleSubmit}>
      <h3>Join with invite code</h3>
      <div className="chat-form__row">
        <input
          id="invite-code"
          type="text"
          name="invite-code"
          placeholder="e.g. K7M2P9QX"
          required
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />
        <button type="submit" className="chat-btn" disabled={isPending}>
          Join
        </button>
      </div>
    </form>
  );
};

export default JoinGroupForm;
