/* card — React thuần. data-slot theo shadcn/ui `bases/base/ui/card.tsx`
   (MIT, commit c666d3c): card, card-header, card-title, card-description,
   card-content, card-footer, card-action.

   Quyết định: card "bấm được" render thành <a> khi có `href`, <button> khi có `onClick`,
   <div> khi không — vì chỉ <a>/<button> mới vào tab order và có ngữ nghĩa đúng.
   Không bao giờ gắn onClick lên <div> rồi tự thêm tabIndex: đó là tự chế lại nút. */

import { forwardRef } from "react";

export const Card = forwardRef(function Card(
  { href, onClick, variant = "default", interactive, children, className = "", ...props },
  ref
) {
  const isLink = typeof href === "string";
  const Comp = isLink ? "a" : onClick ? "button" : "div";
  const clickable = interactive ?? Boolean(href || onClick);

  return (
    <Comp
      ref={ref}
      {...(isLink ? { href } : {})}
      {...(Comp === "button" ? { type: "button", onClick } : {})}
      {...(Comp === "div" && onClick ? { onClick } : {})}
      className={`ui-card ${className}`.trim()}
      data-slot="card"
      data-variant={variant}
      data-interactive={clickable ? "true" : undefined}
      {...props}
    >
      {children}
    </Comp>
  );
});

export function CardMedia({ children, ...props }) {
  return (
    <div className="ui-card__media" data-slot="card-media" aria-hidden={children ? undefined : "true"} {...props}>
      {children}
    </div>
  );
}

export function CardBody({ children, ...props }) {
  return (
    <div className="ui-card__body" data-slot="card-content" {...props}>
      {children}
    </div>
  );
}

export function CardEyebrow({ children, ...props }) {
  return (
    <span className="ui-card__eyebrow" data-slot="card-eyebrow" {...props}>
      {children}
    </span>
  );
}

export function CardTitle({ children, as: Comp = "h3", ...props }) {
  return (
    <Comp className="ui-card__title" data-slot="card-title" {...props}>
      {children}
    </Comp>
  );
}

export function CardDesc({ children, ...props }) {
  return (
    <p className="ui-card__desc" data-slot="card-description" {...props}>
      {children}
    </p>
  );
}

export function CardFooter({ children, ...props }) {
  return (
    <div className="ui-card__footer" data-slot="card-footer" {...props}>
      {children}
    </div>
  );
}

export default Card;
