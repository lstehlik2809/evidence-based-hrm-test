// Rynes, Colbert & Brown (2002), as presented in the original test.
const items = [
  {
    "n": 1,
    "text": "1. Leadership training is ineffective because good leaders are born, not made.",
    "area": "Management practices",
    "correct": "FALSE",
    "rate": 96,
    "evidence": "Field study evidence that leadership behaviors and effectiveness increase following training (Barling et al., 1996). Evidence that leadership behaviors are only weakly predicted by dispositional characteristics (Judge & Bono, 2000) that are heritable (Loehlin et al., 1998; Reimann et al., 1997).",
    "notes": ""
  },
  {
    "n": 2,
    "text": "2. The most important requirement for an effective leader is to have an outgoing, enthusiastic personality.",
    "area": "Management practices",
    "correct": "FALSE",
    "rate": 82,
    "evidence": "This kind of personality is, on average, an asset for leadership. A recent meta-analysis estimates a corrected validity coefficient of .31 between extraversion and leader effectiveness (Judge et al., in press). However, intelligence has an even higher correlation (.52; Lord et al., 1986). Also, some highly effective leaders are distinctly introverted (Bennis & Nanus, 1997; Collins, 2001).",
    "notes": "Although it is unlikely that any future variables will produce higher validities than intelligence, work on leader behaviors (such as visionsetting and communication skills) is just beginning, so little is known about their average effect sizes. We do know (e.g., Barling et al., 1996; Baum et al., 1998) that leadership success can be affected by leaders’ behaviors and not just their traits, so future research would be useful."
  },
  {
    "n": 3,
    "text": "3. Once employees have mastered a task, they perform better when they are told to “do their best” than when they are given specific, difficult performance goals.",
    "area": "Management practices",
    "correct": "FALSE",
    "rate": 82,
    "evidence": "Employees reach higher levels of performance when they are given difficult-yetattainable goals rather than told to do their best. This is one of the most robust findings in  all of industrial/organizational psychology (Locke & Latham, 1990).",
    "notes": ""
  },
  {
    "n": 4,
    "text": "4. Companies with vision statements perform better than those without them.",
    "area": "Management practices",
    "correct": "TRUE",
    "rate": 62,
    "evidence": "Baum et al. (1998) found that growth oriented visions and strong vision communication produced significantly higher firm growth rates. Hoch et al. (1999) found that 93% of the most successful software firms had clear and ambitious visions, as compared with 25% of the least successful. The importance of having a product vision for successful product development has also been reviewed by Brown & Eisenhardt (1995).",
    "notes": ""
  },
  {
    "n": 5,
    "text": "5. Companies with very low rates of professional turnover are less profitable than those with moderate turnover rates.",
    "area": "Management practices",
    "correct": "FALSE",
    "rate": 62,
    "evidence": "Bain & Company (Reichheld, 1996) has analyzed the economics of professional turnover in several industries. For example, in brokerage firms, they calculated that an increase in broker retention rates from 80% to 90% results in an increase of 155% in the average net present value of a new broker. A general model of the “economics of employee loyalty” is also presented.",
    "notes": "This finding might not hold true in certain types of internal labor market contexts — e.g., organizations with strong employment “guarantees” (e.g., government employment), or organizations with very strong contingency reward systems or “up-or-out”  promotion & partnership systems. More contingencybased research would be useful."
  },
  {
    "n": 6,
    "text": "6. If a company feels it must downsize employees, the most profitable way to do it is through targeted cuts rather than attrition.",
    "area": "Management practices",
    "correct": "TRUE",
    "rate": 54,
    "evidence": "Morris, Cascio, & Young (1999) tracked changes in employment of the S&P 500 companies over a 12-year period. They found that companies whose downsizing was associated with sale of assets (i.e., strategic or targeted downsizing) had improved their return on assets by the second year after downsizing. In contrast, pure “employment downsizers” still had lower ROAs two years later than they had before downsizing. See also Cameron et al. (1993).",
    "notes": ""
  },
  {
    "n": 7,
    "text": "7. In order to be evaluated favorably by line managers, the most important competency for HR managers is the ability to manage change.",
    "area": "Management practices",
    "correct": "TRUE",
    "rate": 50,
    "evidence": "This was found by Ulrich et al. (1995), based on more than 12,000 peer and supervisory assessments of the performance of nearly 2,000 HR professionals. Ability to manage change explained 41.2% of the variance in supervisors’ and peers’ evaluations of HR professionals, as compared with 23.3% for HR knowledge and delivery and 18.8% for knowledge of the business.",
    "notes": ""
  },
  {
    "n": 8,
    "text": "8. On average, encouraging employees to participate in decision making is more effective for improving organizational performance than setting performance goals.",
    "area": "Management practices",
    "correct": "FALSE",
    "rate": 18,
    "evidence": "Meta-analytic evidence that the effects of participation are weaker (< 1%) than the effects of goal setting (20%; Locke et al., 1980). These effects also hold at multiple levels of analysis. Further evidence shows that the effects of goal setting are robust (Locke & Latham, 1990), while the effects of participation are highly variable (e.g., Wagner, 1994).",
    "notes": ""
  },
  {
    "n": 9,
    "text": "9. Most managers give employees lower performance appraisals than they objectively deserve.",
    "area": "General employment practices",
    "correct": "FALSE",
    "rate": 94,
    "evidence": "Appraisal leniency is much more common than stringency (Jawahar & Williams, 1997; Longenecker et al., 1987).",
    "notes": ""
  },
  {
    "n": 10,
    "text": "10. Poor performers are generally more realistic about their performance than good performers are.",
    "area": "General employment practices",
    "correct": "FALSE",
    "rate": 88,
    "evidence": "Primary study evidence that poor performers are less accurate about their relative performance than are good performers (Kruger & Dunning, 1999).",
    "notes": ""
  },
  {
    "n": 11,
    "text": "11. Teams with members from different functional areas are likely to reach better solutions to complex problems than teams from a single area.",
    "area": "General employment practices",
    "correct": "TRUE",
    "rate": 88,
    "evidence": "Multiple studies on cross-functional teams have shown positive outcomes for product and project quality (e.g., Keller, 2001; Lutz, 1994; Northcraft et al., 1995; Pelled et al., 1999). At the top management level, Hambrick et al. (1996) found that more heterogeneous teams (with respect to functional area, education, and tenure) made bolder (although slower) competitive moves, causing an overall net positive effect on firm market share and profits.",
    "notes": "Although product outcomes are generally positive, psychosocial outcomes such as member satisfaction or stress are frequently negative. Also, it is possible that at very high levels of multiple types of diversity, interpersonal conflict might overtake the performance benefits of diversity."
  },
  {
    "n": 12,
    "text": "12. Despite the popularity of drug testing, there is no clear evidence that applicants who score positive on drug tests are any less reliable or productive employees.",
    "area": "General employment practices",
    "correct": "FALSE",
    "rate": 57,
    "evidence": "Norman et al. (1990) drug tested more than 4,000 applicants and then followed them through more than 1 year of employment. Those who tested positive had a 59% higher absenteeism rate and a 47% higher involuntary turnover rate. Parish (1989) found significant results for disciplinary actions, and Winkler & Sheridan(1989) for vehicular accidents, absenteeism, and medical costs. See also McDaniel et al. (1988).",
    "notes": ""
  },
  {
    "n": 13,
    "text": "13. Most people overevaluate how well they perform on the job.",
    "area": "General employment practices",
    "correct": "TRUE",
    "rate": 54,
    "evidence": "Meta-analytic and primary study evidence that self-ratings have higher means than peer and supervisor ratings (e.g., Brown, 1986; Harris & Schaubroeck, 1988; Mabe & West, 1982; Thornton, 1980).",
    "notes": ""
  },
  {
    "n": 14,
    "text": "14. Most errors in performance appraisals can be eliminated by providing training that describes the kinds of errors managers tend to make and suggesting ways to avoid them.",
    "area": "General employment practices",
    "correct": "FALSE",
    "rate": 25,
    "evidence": "Most performance appraisal errors are extremely resistant to change (Latham & Wexley, 1994). In addition, training to eliminate one kind of error often introduces other types of errors (e.g., Bernardin & Pence, 1980). Many managers are well aware that they commit errors, but continue to do so for personal and social reasons (Longenecker et al., 1987).",
    "notes": ""
  },
  {
    "n": 15,
    "text": "15. Lecture-based training is generally superior to other forms of training delivery.",
    "area": "Training & Employee development",
    "correct": "FALSE",
    "rate": 96,
    "evidence": "Meta-analytic evidence that computerbased instruction is slightly more effective than traditional instruction (Kulik & Kulik, 1991). Indirect evidence is provided by educational theory suggesting that the medium for instruction is less critical than the events of instruction in determining learning outcomes (e.g., Clark, 1983). In this regard, lecture-based training is a passive technique, while active techniques are typically more effective (Gagne & Medsker, 1996).",
    "notes": ""
  },
  {
    "n": 16,
    "text": "16. Older adults learn more from training than younger adults.",
    "area": "Training & Employee development",
    "correct": "FALSE",
    "rate": 68,
    "evidence": "Meta-analytic evidence that age is negatively associated with learning outcomes (Colquitt et al., 2000). Large sample evidence that age is associated with decreases in cognitive capacities associated with learning (Horn & Cattell, 1967). Primary study evidence of negative relationship with learning in organizational setting (Warr & Bunce, 1995).",
    "notes": ""
  },
  {
    "n": 17,
    "text": "17. The most important determinant of how much training employees actually use on their jobs is how much they learned during training.",
    "area": "Training & Employee development",
    "correct": "FALSE",
    "rate": 60,
    "evidence": "Meta-analytic evidence that post-training knowledge has a smaller relationship with transfer than some individual differences and contextual variables (Colquitt et al., 2000). Primary study evidence that transfer of training climate has a stronger relationship with transfer than learning does, in an organizational setting (Tracey et al., 1995).",
    "notes": ""
  },
  {
    "n": 18,
    "text": "18. Training for simple skills will be more effective if it is presented in one concentrated session than if it is presented in several sessions over time.",
    "area": "Training & Employee development",
    "correct": "FALSE",
    "rate": 59,
    "evidence": "Meta-analytic evidence that training for simple skills is more effective when spaced over time than massed in one session (Donovan & Radosevich, 1999; Lee & Genovese, 1988).",
    "notes": ""
  },
  {
    "n": 19,
    "text": "19. The most valid employment interviews are designed around each candidate’s unique background.",
    "area": "Staffing",
    "correct": "FALSE",
    "rate": 70,
    "evidence": "Meta-analytic evidence that structured interviews (where all candidates receive the same questions) have higher validities than unstructured ones (Schmidt & Hunter, 1998; Wiesner & Cronshaw, 1988).",
    "notes": ""
  },
  {
    "n": 20,
    "text": "20. Although people use many different terms to describe personalities, there are really only four basic dimensions of personality, as captured by the Myers-Briggs Type Indicator (MBTI).",
    "area": "Staffing",
    "correct": "FALSE",
    "rate": 49,
    "evidence": "There are five basic dimensions of personality—the “Big Five” of Conscientiousness, Extraversion, Openness to Experience, Agreeableness, and Emotional Stability/Neuroticism (Digman, 1990). Except for Extraversion, these are not the traits assessed by MBTI.",
    "notes": ""
  },
  {
    "n": 21,
    "text": "21. On average, applicants who answer job advertisements are likely to have higher turnover than those referred by other employees.",
    "area": "Staffing",
    "correct": "TRUE",
    "rate": 49,
    "evidence": "Meta-analytic (e.g., Conard & Ashworth, 1986) and primary study evidence (e.g., Decker & Cornelius, 1979; see Rynes, 1991, for a review).",
    "notes": "Recent evidence on the effects of recruitment sources has been less consistent than earlier evidence. The emergence of the Web as a major recruitment source may also change future recruiting source dynamics."
  },
  {
    "n": 22,
    "text": "22. Being very intelligent is actually a disadvantage for performing well on a low-skilled job.",
    "area": "Staffing",
    "correct": "FALSE",
    "rate": 42,
    "evidence": "The validity coefficient for intelligence is always positive. Hunter (1986) and Schmidt & Hunter (1998) estimate the corrected validity coefficient for unskilled jobs to be .23. (Comparable figures are .40 for semi-skilled, and .58 for professional-managerial jobs.)",
    "notes": ""
  },
  {
    "n": 23,
    "text": "23. There is very little difference among personality inventories in terms of how well they predict an applicant’s likely job performance.",
    "area": "Staffing",
    "correct": "FALSE",
    "rate": 42,
    "evidence": "The validity of personality measures as predictors of performance will depend to a large extent on the degree to which they tap important “Big Five” personality dimensions, particularly Conscientiousness. So, for example, Big Five personality measures are relatively good predictors of performance, while the MBTI doesn't even claim to predict performance (Gardner & Martinko, 1996).",
    "notes": ""
  },
  {
    "n": 24,
    "text": "24. Although there are “integrity tests” that try to predict whether someone will steal, be absent, or otherwise take advantage of an employer, they don’t work well in practice because so many people lie on them.",
    "area": "Staffing",
    "correct": "FALSE",
    "rate": 32,
    "evidence": "Even if applicants or employees do distort their answers, validity of these instruments is still substantial. A large meta-analysis suggested that the overall corrected validity coefficient for integrity tests (across all types of performance measures) is .41. Counterproductive behaviors such as theft or absenteeism are somewhat better predicted (.47) than overall job performance (.34).",
    "notes": ""
  },
  {
    "n": 25,
    "text": "25. One problem with using integrity tests is that they have high degrees of adverse impact on racial minorities.",
    "area": "Staffing",
    "correct": "FALSE",
    "rate": 31,
    "evidence": "A recent study based on four large-sample databases showed “trivial” differences (less than .15 standard deviations in all cases) across Caucasians, Asians, Native Americans, and African Americans (Ones & Viswesvaran, 1998).",
    "notes": ""
  },
  {
    "n": 26,
    "text": "26. On average, conscientiousness is a better predictor of job performance than is intelligence.",
    "area": "Staffing",
    "correct": "FALSE",
    "rate": 18,
    "evidence": "There is considerable meta-analytic evidence that intelligence is a better predictor of job performance than conscientiousness (Schmidt & Hunter, 1998; average validity coefficient for intelligence = .51 vs. .31 for conscientiousness).",
    "notes": ""
  },
  {
    "n": 27,
    "text": "27. Companies that screen job applicants for values have higher performance than those that screen for intelligence.",
    "area": "Staffing",
    "correct": "FALSE",
    "rate": 16,
    "evidence": "Meta-analytic evidence that intelligence is the best established predictor of job performance (Schmidt & Hunter, 1998). Primary study evidence that the effect of values on job performance is dependent on many factors (Adkins et al., 1996); values influence perceptual organization and guide decision making, but their link to job performance is unclear (Ravlin & Meglino, 1987).",
    "notes": "Overall findings unlikely to  change. However, additional studies are needed at the organizational level of analysis. In addition, more “values” studies are needed that measure performance as an outcome (most values research has examined affective outcomes such as satisfaction, tenure, and commitment)."
  },
  {
    "n": 28,
    "text": "28. When pay must be reduced or frozen, there is little a company can do or say to reduce employee dissatisfaction and dysfunctional behaviors.",
    "area": "Compensation & Benefits",
    "correct": "FALSE",
    "rate": 72,
    "evidence": "Both laboratory and organizational field research shows that providing procedurally just explanations of pay cuts can dramatically reduce the negative side effects (Greenberg, 1990, 1993).",
    "notes": ""
  },
  {
    "n": 29,
    "text": "29. Most employees prefer to be paid on the basis of individual performance rather than on team or organizational performance.",
    "area": "Compensation & Benefits",
    "correct": "TRUE",
    "rate": 81,
    "evidence": "Multiple studies have demonstrated this result (e.g., BNA, 1988; Cable & Judge, 1994). For example, Bretz & Judge (1994) found that of seven organizational characteristics, the one that best predicted simulated organizational choice was pay for individual (versus team-based) productivity.",
    "notes": ""
  },
  {
    "n": 30,
    "text": "30. Merit pay systems cause so many problems that companies without them tend to have higher performance than companies with them.",
    "area": "Compensation & Benefits",
    "correct": "FALSE",
    "rate": 66,
    "evidence": "Positive relationships have been shown between merit systems and organization level performance by Kopelman & Reinharth (1982) and Kopelman, Rovenpor, & Cayer (1991). Heneman (1992) reviewed five studies establishing a positive merit system-performance link. Even the major empirical study to raise “cautions” about merit pay (Pearce et al., 1985) found increases in performance after merit pay implementation; the increases simply failed to reach statistical significance (with a very small sample size).",
    "notes": ""
  },
  {
    "n": 31,
    "text": "31. There is a positive relationship between the proportion of managers receiving organizationally based pay incentives and company profitability.",
    "area": "Compensation & Benefits",
    "correct": "TRUE",
    "rate": 62,
    "evidence": "Gerhart & Milkovich (1990) found that companies with 80% managerial eligibility for stock options had 25% higher return on assets than companies where only 20% of managers were eligible. (See also Welbourne & Andrews, 1996).",
    "notes": ""
  },
  {
    "n": 32,
    "text": "32. New companies have a better chance of surviving if all employees receive incentives based on organization-wide performance.",
    "area": "Compensation & Benefits",
    "correct": "TRUE",
    "rate": 59,
    "evidence": "New companies that placed a high value on their employees (as coded from prospectuses) and that included high levels of organizational-performance-based pay had dramatically higher five-year survival rates (92%) than those who were low on both dimensions (34%: Welbourne & Andrews, 1996).",
    "notes": ""
  },
  {
    "n": 33,
    "text": "33. Talking about salary issues during performance appraisals tends to hurt morale and future performance.",
    "area": "Compensation & Benefits",
    "correct": "FALSE",
    "rate": 51,
    "evidence": "In a field study of nine different sites, Prince & Lawler (1986) found that salary discussions had positive rather than negative effects on employee attitudes and subsequent performance improvement. In addition, the positive effects were strongest for those with lower initial performance and where initial perceptions of performance were most discrepant between supervisors and employees. For similar results based on employee surveys at General Electric, see Welch (2001).",
    "notes": "Could use more research on this, but the limited research available suggests that neither morale nor performance suffers from linking pay discussions with performance discussions. Even if short-term morale were to be affected, one could not infer that either longer-term morale or performance would be negatively affected. For example, equity theory predicts the effect can easily go the other way—e.g., people working harder to reduce their dissatisfaction with the previous appraisal."
  },
  {
    "n": 34,
    "text": "34. Most employees prefer variable pay systems (e.g., incentive schemes, gain sharing, stock options) to fixed pay systems.",
    "area": "Compensation & Benefits",
    "correct": "FALSE",
    "rate": 40,
    "evidence": "A national survey showed that 63% of workers surveyed prefer straight salary, followed by individual incentives (22%) and company-wide incentives (12%; BNA, 1988). Cable & Judge (1994) found a similar preference for fixed pay among jobseeking college students. Also, theories of risk and agency theory have as a core assumption that employees require a compensating risk differential in order to make variable pay acceptable to them (e.g., Jensen & Meckling, 1976).",
    "notes": ""
  },
  {
    "n": 35,
    "text": "35. Surveys that directly ask employees how important pay is to them are likely to overestimate pay’s true importance in actual decisions.",
    "area": "Compensation & Benefits",
    "correct": "FALSE",
    "rate": 35,
    "evidence": "Probably due to social desirability and/or lack of self-insight, people tend to say pay is less important to them than the weights they actually place on pay in making choice decisions (Feldman & Arnold, 1978; Rynes et al., 1983). People also think that others who are “just like them” place a higher importance on pay than they themselves do (Jurgensen, 1978)—further evidence of possible lack of self-insight about motivations. These results are also consistent with broader findings from the decision sciences that people tend to underestimate the importance of the most important factors in their decisions (Slovic & Lichtenstein, 1971).",
    "notes": ""
  }
];
