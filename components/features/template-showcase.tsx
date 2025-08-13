import { FeatureSteps } from "./features"

const features = [
  {
    step: 'Step 1',
    title: 'Portfolios',
    content: 'Showcase your work and achievements with customizable portfolio templates. ',
    image: '/products/pheonix.png'
  },
  {
    step: 'Step 2',
    title: 'StartUps Templates',
    content: 'Explore a curated collection of startup templates tailored for Web3 projects. ',
    image: '/products/Syntax1.png'
  },
  {
    step: 'Step 3',
    title: 'Marketing Templates',
    content: 'Access a variety of marketing templates designed to help you promote your projects, engage your audience, and grow your brand effectively.',
    image: '/products/aiagent.png'
  },
]

export function FeatureStepsDemo() {
  return (
    <FeatureSteps
      features={features}
      title="Let's check this out"
      autoPlayInterval={4000}
      imageHeight="h-[500px]"
    />
  )
}