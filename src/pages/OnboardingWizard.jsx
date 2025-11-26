import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { onboardingService } from '../services/onboardingService'
import { setCurrentProjectId } from '../services/controlsService'
import {
  Ban,
  Box,
  CircleDot,
  Cloud,
  CreditCard,
  Database,
  Ellipsis,
  Eye,
  FileText,
  Flame,
  GitBranch,
  Gitlab,
  Globe,
  Hand,
  KeyRound,
  Layers,
  Mail,
  MessageSquare,
  Monitor,
  Server,
  Settings,
  Shield,
  Ticket,
  Workflow,
  Zap,
} from 'lucide-react'
import StepIndicator from '../components/wizard/StepIndicator'
import SelectableCard from '../components/wizard/SelectableCard'
import '../wizard.css'

const initialAnswers = {
  companyName: '',
  companySize: '',
  goal: 'not_sure',
  identityProvider: [],
  infrastructure: '',
  sourceCode: '',
  deployment: '',
  dataStorage: [],
  observability: [],
  incidentTracking: '',
  vendors: [],
}

const iconLibrary = {
  cloud: Cloud,
  bolt: Zap,
  key: KeyRound,
  globe: Globe,
  workflow: Workflow,
  database: Database,
  cube: Box,
  flame: Flame,
  shield: Shield,
  eye: Eye,
  stack: Layers,
  ticket: Ticket,
  doc: FileText,
  payment: CreditCard,
  message: MessageSquare,
  mail: Mail,
  monitor: Monitor,
  server: Server,
  gear: Settings,
  dots: Ellipsis,
  ban: Ban,
  git: GitBranch,
  gitlab: Gitlab,
  bitbucket: Box,
  circleci: CircleDot,
  hand: Hand,
}

const renderIcon = (token) => {
  if (!token) return undefined
  const Icon = iconLibrary[token]
  return Icon ? <Icon size={28} strokeWidth={1.75} /> : undefined
}

// Map API step IDs to answer field names
const stepIdToFieldMap = {
  identity: 'identityProvider',
  hosting: 'infrastructure',
  code: 'sourceCode',
  data: 'dataStorage',
  logging: 'observability',
  incidents: 'incidentTracking',
}

// Determine if a step field should be multi-select
const isMultiSelectField = (field) => {
  return ['identityProvider', 'dataStorage', 'observability', 'vendors'].includes(
    field
  )
}

const cardOptions = {
  companySize: [
    { value: '1-10', label: '1–10' },
    { value: '11-50', label: '11–50' },
    { value: '51-200', label: '51–200' },
    { value: '200+', label: '200+' },
  ],
  companyGoal: [
    { value: 'soc2_type_i', label: 'SOC 2 Type I' },
    { value: 'soc2_type_ii', label: 'SOC 2 Type II' },
    { value: 'not_sure', label: 'Not sure' },
  ],
  identityProviders: [
    { value: 'google_workspace', label: 'Google Workspace', icon: 'globe' },
    { value: 'azure_ad', label: 'Microsoft 365', icon: 'stack' },
    { value: 'okta', label: 'Okta', icon: 'key' },
    { value: 'jumpcloud', label: 'JumpCloud', icon: 'cloud' },
    { value: 'aws', label: 'AWS IAM Identity Center', icon: 'shield' },
    { value: 'github', label: 'GitHub', icon: 'git' },
    { value: 'custom', label: 'Custom login', icon: 'gear' },
    { value: 'other', label: 'Other', icon: 'dots' },
  ],
  infrastructures: [
    { value: 'aws', label: 'Amazon Web Services', icon: 'cloud' },
    { value: 'gcp', label: 'Google Cloud (GCP)', icon: 'cloud' },
    { value: 'azure', label: 'Microsoft Azure', icon: 'cloud' },
    { value: 'vercel', label: 'Vercel', icon: 'bolt' },
    { value: 'netlify', label: 'Netlify', icon: 'workflow' },
    { value: 'digitalocean', label: 'DigitalOcean', icon: 'cube' },
    { value: 'onprem', label: 'On-premises', icon: 'server' },
    { value: 'other', label: 'Other', icon: 'dots' },
  ],
  sourceCode: [
    { value: 'github', label: 'GitHub', icon: 'git' },
    { value: 'gitlab', label: 'GitLab', icon: 'gitlab' },
    { value: 'bitbucket', label: 'Bitbucket', icon: 'bitbucket' },
    { value: 'other', label: 'Other', icon: 'doc' },
  ],
  deployment: [
    { value: 'github-actions', label: 'GitHub Actions', icon: 'workflow' },
    { value: 'gitlab-ci', label: 'GitLab CI/CD', icon: 'workflow' },
    { value: 'circleci', label: 'CircleCI', icon: 'circleci' },
    { value: 'manual', label: 'Manual deployments', icon: 'hand' },
    { value: 'other', label: 'Other', icon: 'dots' },
  ],
  dataStorage: [
    { value: 'postgres', label: 'Postgres', icon: 'database' },
    { value: 'mysql', label: 'MySQL', icon: 'database' },
    { value: 'mongodb', label: 'MongoDB Atlas', icon: 'database' },
    { value: 'dynamodb', label: 'DynamoDB', icon: 'database' },
    { value: 'firebase', label: 'Firebase', icon: 'flame' },
    { value: 'redis', label: 'Redis', icon: 'stack' },
    { value: 's3', label: 'S3 / GCS', icon: 'cube' },
    { value: 'other', label: 'Other', icon: 'dots' },
  ],
  observability: [
    { value: 'cloudwatch', label: 'AWS CloudWatch', icon: 'eye' },
    { value: 'gcp-logging', label: 'GCP Logging', icon: 'eye' },
    { value: 'datadog', label: 'Datadog', icon: 'monitor' },
    { value: 'sentry', label: 'Sentry', icon: 'shield' },
    { value: 'elk', label: 'ELK Stack', icon: 'stack' },
    { value: 'none', label: 'None', icon: 'ban' },
  ],
  incidentTracking: [
    { value: 'jira', label: 'Jira', icon: 'ticket' },
    { value: 'notion', label: 'Notion', icon: 'doc' },
    { value: 'google', label: 'Google Docs / Sheets', icon: 'doc' },
    { value: 'none', label: "We don't track incidents", icon: 'ban' },
    { value: 'other', label: 'Other', icon: 'dots' },
  ],
  vendors: [
    { value: 'aws', label: 'AWS', icon: 'cloud' },
    { value: 'gcp', label: 'GCP', icon: 'cloud' },
    { value: 'azure', label: 'Azure', icon: 'cloud' },
    { value: 'stripe', label: 'Stripe', icon: 'payment' },
    { value: 'cloudflare', label: 'Cloudflare', icon: 'shield' },
    { value: 'twilio', label: 'Twilio', icon: 'message' },
    { value: 'sendgrid', label: 'SendGrid', icon: 'mail' },
    { value: 'mongo', label: 'MongoDB Atlas', icon: 'database' },
    { value: 'other', label: 'Others', icon: 'dots' },
  ],
}

const SectionHeading = ({ label, helper, required = true }) => (
  <header className="wizard-section-head">
    <div>
      <p>{label}</p>
      {helper && <span>{helper}</span>}
    </div>
    {required && <small>Required</small>}
  </header>
)

const Grid = ({ children }) => (
  <div className="wizard-grid">{children}</div>
)

const MultiGrid = ({ children }) => (
  <div className="wizard-grid wizard-grid--multi">{children}</div>
)

const OnboardingWizard = () => {
  const navigate = useNavigate()
  const [currentStep, setCurrentStep] = useState(0)
  const [answers, setAnswers] = useState(initialAnswers)
  const [isGenerating, setIsGenerating] = useState(false)
  const [isComplete, setIsComplete] = useState(false)
  const [onboardingSteps, setOnboardingSteps] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)
  const [completionData, setCompletionData] = useState(null)

  // Fetch onboarding steps on mount
  useEffect(() => {
    const fetchSteps = async () => {
      try {
        setIsLoading(true)
        const response = await onboardingService.startOnboarding()
        if (response.success && response.data?.onboardingSteps) {
          // Sort steps by step_order
          const sortedSteps = [...response.data.onboardingSteps].sort(
            (a, b) => a.step_order - b.step_order
          )
          setOnboardingSteps(sortedSteps)
        }
      } catch (err) {
        setError(
          err.response?.data?.message ||
            err.message ||
            'Failed to load onboarding steps'
        )
      } finally {
        setIsLoading(false)
      }
    }
    fetchSteps()
  }, [])

  // Build steps array: company step (hardcoded) + API steps
  const steps = useMemo(() => {
    const companyStep = {
      id: 'company',
      title: 'Company Basics',
      shortLabel: 'Company',
      validate: (answers) =>
        Boolean(answers.companyName && answers.companySize && answers.goal),
    }

    const onboardingStepConfigs = onboardingSteps.map((onboardingStep) => {
      const field = stepIdToFieldMap[onboardingStep.id]
      const isMulti = isMultiSelectField(field)

      return {
        id: onboardingStep.id,
        title: onboardingStep.title,
        shortLabel: onboardingStep.shortLabel,
        validate: (answers) => {
          if (!field) return true
          if (isMulti) {
            return Array.isArray(answers[field]) && answers[field].length > 0
          }
          return Boolean(answers[field])
        },
        onboardingStep, // Store full onboarding step data
      }
    })

    return [companyStep, ...onboardingStepConfigs]
  }, [onboardingSteps])

  const step = steps[currentStep]
  const isLastStep = currentStep === steps.length - 1
  const canContinue = step ? step.validate(answers) : false

  if (isLoading) {
    return (
      <main className="wizard-shell">
        <div className="wizard-card-wrap">
          <div className="wizard-loading">
            <div className="wizard-spinner" aria-hidden="true" />
            <div>
              <p>Loading onboarding steps...</p>
            </div>
          </div>
        </div>
      </main>
    )
  }

  if (error) {
    return (
      <main className="wizard-shell">
        <div className="wizard-card-wrap">
          <div className="wizard-panel">
            <p style={{ color: 'red' }}>{error}</p>
          </div>
        </div>
      </main>
    )
  }

  const updateAnswer = (field, value) => {
    setAnswers((prev) => ({ ...prev, [field]: value }))
  }

  const toggleMultiValue = (field, value) => {
    setAnswers((prev) => {
      const exists = prev[field].includes(value)
      return {
        ...prev,
        [field]: exists
          ? prev[field].filter((item) => item !== value)
          : [...prev[field], value],
      }
    })
  }

  // Transform deployment method key (e.g., "github-actions" -> "github_actions")
  const normalizeDeploymentKey = (key) => {
    return key ? key.replace(/-/g, '_') : key
  }

  // Collect all system keys from answers
  const collectSystemKeys = (answers) => {
    const systemKeys = new Set()

    // Identity providers
    if (answers.identityProvider && Array.isArray(answers.identityProvider)) {
      answers.identityProvider.forEach((key) => systemKeys.add(key))
    }

    // Infrastructure/hosting
    if (answers.infrastructure) {
      systemKeys.add(answers.infrastructure)
    }

    // Source code
    if (answers.sourceCode) {
      systemKeys.add(answers.sourceCode)
    }

    // Deployment
    if (answers.deployment) {
      systemKeys.add(normalizeDeploymentKey(answers.deployment))
    }

    // Data storage
    if (answers.dataStorage && Array.isArray(answers.dataStorage)) {
      answers.dataStorage.forEach((key) => systemKeys.add(key))
    }

    // Observability/logging
    if (answers.observability && Array.isArray(answers.observability)) {
      answers.observability.forEach((key) => systemKeys.add(key))
    }

    // Incident tracking
    if (answers.incidentTracking) {
      systemKeys.add(answers.incidentTracking)
    }

    // Vendors (if any)
    if (answers.vendors && Array.isArray(answers.vendors)) {
      answers.vendors.forEach((key) => systemKeys.add(key))
    }

    return Array.from(systemKeys).map((key) => ({ system_key: key }))
  }

  // Transform answers to API format
  const transformAnswers = (answers) => {
    // Map goal value to primaryGoal format
    const goalMap = {
      soc2_type_i: 'Achieve SOC2 Type I',
      soc2_type_ii: 'Achieve SOC2 Type II',
      not_sure: 'Not sure',
    }

    return {
      companyName: answers.companyName || '',
      companySize: answers.companySize || '',
      primaryGoal: goalMap[answers.goal] || answers.goal || 'Not sure',
      identityProviders: answers.identityProvider || [],
      hostingProviders: answers.infrastructure ? [answers.infrastructure] : [],
      sourceCodeRepos: answers.sourceCode ? [answers.sourceCode] : [],
      deploymentMethods: answers.deployment
        ? [normalizeDeploymentKey(answers.deployment)]
        : [],
      dataStores: answers.dataStorage || [],
      loggingTools: answers.observability || [],
      incidentManagementTools: answers.incidentTracking
        ? [answers.incidentTracking]
        : [],
    }
  }

  const handleContinue = async () => {
    if (!canContinue) return
    if (isLastStep) {
      setIsGenerating(true)
      setError(null)

      try {
        const systems = collectSystemKeys(answers)
        const transformedAnswers = transformAnswers(answers)
        const projectName = `${answers.companyName || 'My'} SOC2 Project`

        const response = await onboardingService.completeOnboarding({
          projectName,
          systems,
          answers: transformedAnswers,
        })

        if (response.success) {
          setCompletionData(response.data)
          // Store project ID for future use
          if (response.data?.projectId) {
            setCurrentProjectId(response.data.projectId)
          }
          setIsComplete(true)
        }
      } catch (err) {
        setError(
          err.response?.data?.message ||
            err.message ||
            'Failed to generate readiness report. Please try again.'
        )
      } finally {
        setIsGenerating(false)
      }
      return
    }
    setError(null)
    setCurrentStep((prev) => prev + 1)
  }

  const handleBack = () => {
    if (currentStep === 0) return
    setError(null)
    setCurrentStep((prev) => prev - 1)
  }

  const renderStep = () => {
    if (isComplete) {
      return (
        <div className="wizard-success">
          <div className="wizard-success__badge">✓</div>
          <h2>Readiness plan generated</h2>
          <p>
            {completionData
              ? `We analyzed your stack and identified ${completionData.controlsCount} controls with ${completionData.automatableCount} automatable. View the dashboard to share with your auditor.`
              : 'We analyzed your stack and prioritized the controls that need the most attention. View the dashboard to share with your auditor.'}
          </p>
          <div className="wizard-summary">
            <div>
              <span>Company</span>
              <strong>{answers.companyName}</strong>
            </div>
            <div>
              <span>Goal</span>
              <strong>
                {
                  cardOptions.companyGoal.find(
                    (option) => option.value === answers.goal
                  )?.label
                }
              </strong>
            </div>
            {completionData && (
              <div>
                <span>Project</span>
                <strong>{completionData.projectName}</strong>
              </div>
            )}
          </div>
          <button
            className="wizard-primary"
            type="button"
            onClick={() => navigate('/dashboard')}
          >
            Go to dashboard
          </button>
        </div>
      )
    }

    switch (step.id) {
      case 'company':
        return (
          <div className="wizard-panel">
            <SectionHeading
              label="Let's build your SOC2 Readiness Plan."
              helper="We'll customize a compliance roadmap based on your specific tech stack."
            />
            <label className="wizard-field">
              <span>Company name</span>
              <input
                type="text"
                placeholder="Acme Inc."
                value={answers.companyName}
                onChange={(event) =>
                  updateAnswer('companyName', event.target.value)
                }
              />
            </label>
            <SectionHeading label="Company size" helper="Your team headcount" />
            <Grid>
              {cardOptions.companySize.map((option) => (
                <SelectableCard
                  key={option.value}
                  label={option.label}
                  value={option.value}
                  selected={answers.companySize === option.value}
                  onSelect={(value) => updateAnswer('companySize', value)}
                />
              ))}
            </Grid>
            <SectionHeading label="Primary goal" helper="Pick the closest fit" />
            <Grid>
              {cardOptions.companyGoal.map((option) => (
                <SelectableCard
                  key={option.value}
                  label={option.label}
                  value={option.value}
                  selected={answers.goal === option.value}
                  onSelect={(value) => updateAnswer('goal', value)}
                />
              ))}
            </Grid>
          </div>
        )
      default:
        // Render API steps dynamically
        if (step.onboardingStep) {
          const onboardingStep = step.onboardingStep
          const field = stepIdToFieldMap[onboardingStep.id]
          const isMulti = isMultiSelectField(field)
          const currentValue = field ? answers[field] : null

          return (
            <div className="wizard-panel">
              <SectionHeading
                label={onboardingStep.title}
                helper={onboardingStep.help_text || onboardingStep.question}
              />
              {isMulti ? (
                <MultiGrid>
                  {onboardingStep.options.map((option) => (
                    <SelectableCard
                      key={option.key}
                      label={option.label}
                      value={option.key}
                      selected={
                        Array.isArray(currentValue) &&
                        currentValue.includes(option.key)
                      }
                      onSelect={(value) => {
                        if (field) {
                          toggleMultiValue(field, value)
                        }
                      }}
                      icon={option.icon ? renderIcon(option.icon) : undefined}
                      isMulti
                    />
                  ))}
                </MultiGrid>
              ) : (
                <Grid>
                  {onboardingStep.options.map((option) => (
                    <SelectableCard
                      key={option.key}
                      label={option.label}
                      value={option.key}
                      selected={currentValue === option.key}
                      onSelect={(value) => {
                        if (field) {
                          updateAnswer(field, value)
                        }
                      }}
                      icon={option.icon ? renderIcon(option.icon) : undefined}
                    />
                  ))}
                </Grid>
              )}
            </div>
          )
        }
        return null
    }
  }

  return (
    <main className="wizard-shell">
      <div className="wizard-card-wrap">
        <StepIndicator steps={steps} currentIndex={currentStep} />
        <div className="wizard-content" data-state={isGenerating ? 'loading' : ''}>
          {isGenerating ? (
            <div className="wizard-loading">
              <div className="wizard-spinner" aria-hidden="true" />
              <div>
                <p>Analyzing compliance gaps...</p>
                <span>
                  Mapping controls for IAM, encryption, monitoring, and vendors.
                </span>
              </div>
            </div>
          ) : (
            <div className="wizard-transition">
              {error && !isComplete && (
                <div
                  style={{
                    color: 'red',
                    marginBottom: '1rem',
                    padding: '1rem',
                    backgroundColor: '#fee',
                    borderRadius: '4px',
                  }}
                >
                  {error}
                </div>
              )}
              {renderStep()}
            </div>
          )}
        </div>
        {!isComplete && (
          <div className="wizard-actions">
            <button
              type="button"
              className="wizard-secondary"
              onClick={handleBack}
              disabled={currentStep === 0}
            >
              Back
            </button>
            <button
              type="button"
              className="wizard-primary"
              disabled={!canContinue}
              onClick={handleContinue}
            >
              {isLastStep ? 'Generate readiness report' : 'Continue'}
            </button>
          </div>
        )}
      </div>
    </main>
  )
}

export default OnboardingWizard

