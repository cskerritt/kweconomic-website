// Only input operations, never field names, input content or calculated values.
// A browser may report an autofill as a trusted replacement or an untyped input.
const manualEdit = /^(?:insertText|insertCompositionText|insertFromPaste|insertFromDrop|delete[A-Za-z]+|historyUndo|historyRedo)$/;

export function createScenarioEdits(record: (action: "calculator_start" | "calculator_complete") => void) {
  let pending = false;
  let started = false;
  let complete = false;
  return {
    // A cached page keeps the workbench mounted across visits. End only its
    // measurement state, leaving the scenario and pinned comparison intact.
    watchPageHide() {
      const endVisit = () => {
        pending = false;
        started = false;
        complete = false;
      };
      const target = window;
      target.addEventListener("pagehide", endVisit);
      return () => target.removeEventListener("pagehide", endVisit);
    },
    changed(trusted: boolean, inputType: string | undefined, autofill: boolean) {
      pending = !complete && trusted && !autofill && manualEdit.test(inputType ?? "");
    },
    rendered(validCustomResult: boolean) {
      if (!pending) return;
      pending = false;
      if (!started) {
        started = true;
        record("calculator_start");
      }
      if (validCustomResult) {
        complete = true;
        record("calculator_complete");
      }
    },
  };
}
