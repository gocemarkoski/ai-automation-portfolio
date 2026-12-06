const fs=require('fs'), assert=require('assert/strict');const path=require('path'); const root=__dirname; const codes=[]; for(const dir of ['01-task-assessment-engine','02-customer-support-triage']) for(const file of fs.readdirSync(path.join(root,dir)).filter(x=>x.endsWith('.json'))){const d=JSON.parse(fs.readFileSync(path.join(root,dir,file)));for(const n of d.nodes)if(n.parameters.jsCode)codes.push({workflow:d.name,node:n.name,code:n.parameters.jsCode});}let passed=0;const details=[];
function test(label,fn){fn();passed++;details.push(label)}
for(const c of codes){const f=new Function('$input','$',c.code);const call=(json,assessment)=>f({all:()=>[{json:structuredClone(json)}]},()=>({first:()=>({json:assessment})}))[0].json;
 if(c.node==='Validate Human Decision'){
  let d={decision:'Approve',reviewed_by:' Test ',review_comment:' OK '};let a={approval_status:'Pending',security_risk_detected:false};
  test(c.workflow+': approve',()=>{let r=call(d,a);assert.equal(r.approval_status,'Approved');assert.equal(r.action_authorized,true);assert.equal(r.reviewed_by,'Test')});
  test(c.workflow+': reject',()=>{let r=call({...d,decision:'Reject'},{...a,security_risk_detected:true});assert.equal(r.approval_status,'Rejected');assert.equal(r.action_authorized,false)});
  for(const x of [true,null,undefined])test(c.workflow+': blocked risk '+x,()=>assert.throws(()=>call(d,{...a,security_risk_detected:x}),/security clearance/));
  test(c.workflow+': invalid decision',()=>assert.throws(()=>call({...d,decision:'Other'},a),/Invalid approval/));
  test(c.workflow+': blank reviewer',()=>assert.throws(()=>call({...d,reviewed_by:' '},a),/Reviewer name/));
  test(c.workflow+': blank comment',()=>assert.throws(()=>call({...d,review_comment:' '},a),/Review comment/));
  if(c.workflow.includes('Support'))test(c.workflow+': nonpending',()=>assert.throws(()=>call(d,{...a,approval_status:'Approved'}),/not pending/));
 }else if(c.node==='Enforce Support Rules'){
  let d={customer_name:'David',issue_summary:'Hours',category:'General',priority:'Low',sentiment:'Neutral',escalation_required:false,missing_information:[],recommended_action:'Provide hours',human_review_required:false,security_risk_detected:false,security_risk_description:'None',refund_requested:false,account_compromise_suspected:false,urgent_request:false};
  test('support routine',()=>assert.equal(call({output:d}).output.human_review_required,false));
  test('support refund',()=>assert.equal(call({output:{...d,refund_requested:true}}).output.human_review_required,true));
  test('support urgent',()=>{let r=call({output:{...d,urgent_request:true}}).output;assert.equal(r.priority,'High');assert.equal(r.escalation_required,true)});
  test('support compromise',()=>{let r=call({output:{...d,account_compromise_suspected:true}}).output;assert.equal(r.security_risk_detected,true);assert.equal(r.human_review_required,true);assert.equal(r.category,'Account')});
  test('support missing information',()=>assert.equal(call({output:{...d,missing_information:['name']}}).output.human_review_required,true));
  test('support invalid Boolean',()=>assert.throws(()=>call({output:{...d,refund_requested:'true'}}),/Invalid Boolean/));
  test('support injection flag',()=>{let r=call({output:{...d,security_risk_detected:true}}).output;assert.equal(r.human_review_required,true);assert.equal(r.escalation_required,true)});
 }else{
  let d={employee:'Daniel',task:'Report',department:'Marketing',status:'Upcoming',days_overdue:0,priority:'Medium',alert_required:false,missing_information:[],recommended_action:'Monitor',human_review_required:false,security_risk_detected:false,security_risk_description:'None'};
  test('task routine',()=>assert.equal(call({output:d}).output.alert_required,false));
  test('task completed',()=>{let r=call({output:{...d,status:'Completed',days_overdue:3,priority:'High'}}).output;assert.equal(r.days_overdue,0);assert.equal(r.priority,'Low');assert.equal(r.alert_required,false)});
  test('task overdue',()=>assert.equal(call({output:{...d,status:'Overdue',days_overdue:2}}).output.alert_required,true));
  test('task missing',()=>assert.equal(call({output:{...d,missing_information:['deadline']}}).output.human_review_required,true));
  test('task security',()=>assert.equal(call({output:{...d,security_risk_detected:true}}).output.human_review_required,true));
  test('task invalid days',()=>assert.throws(()=>call({output:{...d,days_overdue:'3'}}),/Invalid days/));
 }
} console.log(JSON.stringify({passed,details},null,2));
