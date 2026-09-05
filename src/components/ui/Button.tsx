import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";

const baseStyles =
  "group inline-flex items-center gap-2 rounded-sm px-6 py-3.5 text-[15px] font-semibold transition-transform duration-300 ease-smooth hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber focus-visible:outline-offset-2";

const variants = {
  primary: "bg-ink text-white hover:bg-ink-soft",
  ghost: "border border-mist text-ink hover:border-ink",
};

interface CommonProps {
  variant?: keyof typeof variants;
  showArrow?: boolean;
  className?: string;
}

type LinkButtonProps = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

type NativeButtonProps = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

export function Button(props: LinkButtonProps | NativeButtonProps) {
  const { variant = "primary", showArrow = false, className = "", ...rest } = props;
  const classes = `${baseStyles} ${variants[variant]} ${className}`;

  if ("href" in rest && rest.href) {
    const { href, ...anchorProps } = rest as LinkButtonProps;
    const isExternal = href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:");
    if (isExternal) {
      return (
        <a href={href} className={classes} {...anchorProps}>
          {props.children}
          {showArrow && (
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
          )}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...anchorProps}>
        {props.children}
        {showArrow && (
          <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
        )}
      </Link>
    );
  }

  const buttonProps = rest as NativeButtonProps;
  return (
    <button className={classes} {...buttonProps}>
      {props.children}
      {showArrow && (
        <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
      )}
    </button>
  );
}
