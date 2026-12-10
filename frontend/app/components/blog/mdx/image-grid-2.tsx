import { ReactNode, Children, cloneElement, isValidElement, ReactElement } from "react";

interface ImageGrid2Props {
  children: ReactNode;
  description1?: string;
  description2?: string;
}

/**
 * ImageGrid2 - Displays 2 images side by side at equal height
 * Note: On mobile it stacks the images vertically
 *
 * Expected image order:
 * - Image 1: Landscape (1/2 width)
 * - Image 2: Landscape (1/2 width)
 *
 * Layout:
 * [Image 1 (50%)] [Image 2 (50%)]
 *
 * Optional: description1 and description2 display italic captions below each image.
 */
export function ImageGrid2({ children, description1, description2 }: ImageGrid2Props) {
  const images = Children.toArray(children)
    .filter(isValidElement)
    .map((child) =>
      cloneElement(child as ReactElement<{ className?: string }>, {
        className: `w-full h-full object-cover ${(child.props as { className?: string }).className || ""}`,
      })
    );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
      <div className="flex flex-col">
        <div className="overflow-hidden rounded-lg flex-1">{images[0]}</div>
        {description1 && <p className="image-description text-center italic !mt-2">{description1}</p>}
      </div>
      <div className="flex flex-col">
        <div className="overflow-hidden rounded-lg flex-1">{images[1]}</div>
        {description2 && <p className="image-description text-center italic !mt-2">{description2}</p>}
      </div>
    </div>
  );
}
