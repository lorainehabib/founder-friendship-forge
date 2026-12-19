import { CtaBand } from "@/components/Blocks";

interface CtaBlockProps {
  heading?: string;
  text?: string;
}

const CtaBlock = ({
  heading = "Un premier échange",
  text = "Quarante minutes, gratuites et confidentielles, pour voir où vous en êtes et quel format vous correspond.",
}: CtaBlockProps) => <CtaBand heading={heading} text={text} />;

export default CtaBlock;
