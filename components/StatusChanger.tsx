import { changeStatus } from "@/actions/applications";
import { STATUSES, type Status } from "@/lib/types";
import { SelectField } from "./Fields";
import { statusLabel } from "./StatusBadge";
import SubmitButton from "./SubmitButton";

// A small form that sends only the status (a PATCH request). The id is attached with .bind()
export default function StatusChanger({ id, current }: { id: number; current: Status }) {
    return (
        <form action={changeStatus.bind(null, id)} className="grid gap-3">
            <SelectField label="Move to" name="status" defaultValue={current}>
                {STATUSES.map((s) => (
                    <option key={s} value={s}>
                        {statusLabel(s)}
                    </option>
                ))}
            </SelectField>
            <SubmitButton variant="secondary" pendingText="Updating...">
                Update status
            </SubmitButton>
        </form>
    );
}
