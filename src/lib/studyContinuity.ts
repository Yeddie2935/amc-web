// Imported only once a browser has existing adaptive-study data.
import {readStudy, readStudyExams, reconcilePlan, type Store} from "./studyStore";
import {nextStudyTask, planStats} from "./studyPlan";
export function readStudyContinuity(storage:Store) {
  const state=readStudy(storage).state;
  // Reconcile without writes when rendering a Home page link.
  const plan=state.plan?reconcilePlan(state.plan,readStudyExams(storage).attempts,Date.now()):null;
  const stats=plan?planStats(plan):null;
  return {
    plan: plan&&stats&&!stats.finished?{completed:stats.completed,total:stats.total,skipped:stats.skipped,hasNext:!!nextStudyTask(plan)}:null,
    diagnostic:state.diagnostic?.finishedAt===null,
  };
}
