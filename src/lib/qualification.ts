import { z } from "zod";
import { BUDGET_OPTIONS } from "./qualification-budget";

export const organizationOptions = ["Autônomo ou 1–10 funcionários", "11–50 funcionários", "51–200 funcionários", "201+ funcionários"] as const;
export const roleOptions = ["Fundador(a) / Sócio(a)", "Diretor(a) / Gerente", "Coordenador(a) / Supervisor(a)", "Outro"] as const;
export const objectiveOptions = ["Otimizar processos internos", "Melhorar engajamento com clientes", "Gerar mais leads ou vendas", "Outro objetivo"] as const;
export const budgetOptions = BUDGET_OPTIONS;
export const timelineOptions = ["Em até 24 horas", "Em até 3 dias", "Em até 7 dias", "Mais de 7 dias"] as const;
export const countries = [["🇧🇷", "+55"], ["🇺🇸", "+1"], ["🇪🇸", "+34"], ["🇵🇹", "+351"], ["🇫🇷", "+33"], ["🇩🇪", "+49"], ["🇬🇧", "+44"], ["🇮🇹", "+39"], ["🇦🇷", "+54"], ["🇲🇽", "+52"]] as const;
const shortText = z.string().trim().min(2, "Preencha com pelo menos 2 caracteres.").max(200);
export const answerShape = {
  name: shortText,
  email: z.string().trim().email("Informe um email válido.").max(255),
  phone: z.object({ countryCode: z.enum(["+55", "+1", "+34", "+351", "+33", "+49", "+44", "+39", "+54", "+52"]), number: z.string().regex(/^\d{8,15}$/, "Informe de 8 a 15 dígitos.") }),
  organizationSize: z.enum(organizationOptions),
  role: z.enum(roleOptions),
  roleOther: z.string().trim().max(200),
  sector: shortText,
  cnpj: z.string().trim().regex(/^\d{14}$/, "Informe o CNPJ com 14 dígitos, apenas números."),
  oab: z.string().trim().min(3, "Informe seu número de OAB com a UF.").max(30),
  objective: z.enum(objectiveOptions),
  objectiveOther: z.string().trim().max(500),
  description: z.string().trim().min(20, "Descreva sua necessidade com pelo menos 20 caracteres.").max(5000),
  budget: z.enum(BUDGET_OPTIONS),
  timeline: z.enum(timelineOptions),
  instagram: z.string().trim().max(200),
};
export type Answers = { [K in keyof typeof answerShape]: z.infer<(typeof answerShape)[K]> };
export const emptyAnswers: Answers = { name: "", email: "", phone: { countryCode: "+55", number: "" }, organizationSize: organizationOptions[0], role: roleOptions[0], roleOther: "", sector: "", cnpj: "", oab: "", objective: objectiveOptions[0], objectiveOther: "", description: "", budget: BUDGET_OPTIONS[0], timeline: timelineOptions[0], instagram: "" };
type Step = { key: keyof Answers; title: string; label: string; placeholder?: string; hint?: string; options?: readonly string[] };
export const steps: Step[] = [
  { key: "name", title: "Qual é o seu nome?", label: "Vamos nos conhecer", placeholder: "Digite seu nome completo", hint: "Como podemos chamar você?" },
  { key: "email", title: "Qual é o seu email?", label: "Seu contato", placeholder: "seuemail@exemplo.com", hint: "Para conversarmos sobre o seu diagnóstico." },
  { key: "phone", title: "Qual é o seu telefone?", label: "Seu contato", placeholder: "(11) 98765-4321", hint: "Informe seu número com o código de área." },
  { key: "organizationSize", title: "Sobre sua organização - Qual o porte da sua empresa?", label: "Sua organização", options: organizationOptions },
  { key: "role", title: "Sua função na empresa - Qual posição você ocupa?", label: "Sua atuação", options: roleOptions },
  { key: "sector", title: "Setor de atuação - Em qual área sua empresa atua?", label: "Sua especialidade", placeholder: "Ex.: Advocacia Trabalhista, Direito Tributário, Direito Empresarial..." },
  { key: "cnpj", title: "Qual seu CNPJ e OAB?", label: "Seus registros", hint: "Informe o CNPJ do escritório e seu número de OAB com a UF." },
  { key: "objective", title: "Seu objetivo principal - O que você quer alcançar?", label: "Seu próximo passo", options: objectiveOptions },
  { key: "description", title: "Conte-nos mais detalhes - Descreva o que espera resolver", label: "Sua necessidade", placeholder: "Descreva em detalhes o problema que você quer resolver ou o objetivo que deseja alcançar..." },
  { key: "budget", title: "Investimento disponível - Qual sua faixa de orçamento?", label: "Seu investimento", options: BUDGET_OPTIONS },
  { key: "timeline", title: "Quando começar? - Qual o prazo para implementação?", label: "Seu momento", options: timelineOptions },
  { key: "instagram", title: "Quase terminando! - Qual o Instagram da empresa?", label: "Último detalhe", placeholder: "@suaempresa", hint: "Este campo é opcional." },
];
export function validateStep(step: number, answers: Answers, selected: boolean) {
  const entry = steps[step];
  if (!entry) return "Etapa inválida.";
  if (entry.options && !selected) return "Selecione uma opção para continuar.";
  if (entry.key === "cnpj") {
    const cnpjResult = answerShape.cnpj.safeParse(answers.cnpj);
    if (!cnpjResult.success) return cnpjResult.error.issues[0]?.message ?? "Verifique o CNPJ.";
    const oabResult = answerShape.oab.safeParse(answers.oab);
    if (!oabResult.success) return oabResult.error.issues[0]?.message ?? "Verifique a OAB.";
    return "";
  }
  const result = answerShape[entry.key].safeParse(answers[entry.key]);
  if (!result.success) return result.error.issues[0]?.message ?? "Verifique sua resposta.";
  if (entry.key === "role" && answers.role === "Outro" && !answers.roleOther.trim()) return "Especifique sua função.";
  if (entry.key === "objective" && answers.objective === "Outro objetivo" && !answers.objectiveOther.trim()) return "Descreva seu objetivo.";
  return "";
}
