// ========================================
// UTILITY FUNCTIONS
// ========================================
// This file contains helper functions used throughout the app.
// These are general-purpose utilities that don't fit in specific components.

// Import type definition from clsx library
// ClassValue can be a string, object, array, etc.
// clsx is a utility for conditionally joining class names
import { type ClassValue, clsx } from "clsx"

// Import tailwind-merge utility
// twMerge intelligently merges Tailwind CSS classes
// It resolves conflicts (e.g., "p-4 p-2" becomes just "p-2")
import { twMerge } from "tailwind-merge"

/**
 * ===== CN (CLASS NAME) UTILITY FUNCTION =====
 * Combines and deduplicates CSS class names, with special handling for Tailwind CSS.
 * 
 * Why we need this:
 * When building components, we often want to:
 * 1. Apply default classes from the component
 * 2. Allow custom classes from props
 * 3. Conditionally add classes based on state
 * 4. Avoid conflicts when same property is defined multiple times
 * 
 * Example usage:
 * ```tsx
 * // Simple combination
 * cn("text-white", "bg-blue-500") 
 * // Returns: "text-white bg-blue-500"
 * 
 * // Conditional classes (using objects)
 * cn("base-class", { "active-class": isActive, "disabled-class": isDisabled })
 * // Returns: "base-class active-class" (if isActive=true, isDisabled=false)
 * 
 * // Resolving conflicts (twMerge handles this)
 * cn("p-4 text-lg", "p-2") 
 * // Returns: "text-lg p-2" (p-2 overrides p-4)
 * 
 * // Real component example
 * <div className={cn("px-4 py-2 rounded", className)}>
 *   // className prop can override default styles
 * </div>
 * ```
 * 
 * @param inputs - Any number of class values (strings, objects, arrays, etc.)
 * @returns string - Merged and deduplicated class names
 */
export function cn(...inputs: ClassValue[]) {
  // Step 1: clsx() processes all inputs and creates a single string
  //   - Converts objects to strings based on truthy values
  //   - Flattens arrays
  //   - Filters out falsy values (false, null, undefined)
  //   - Joins everything with spaces
  //
  // Step 2: twMerge() intelligently deduplicates Tailwind classes
  //   - Resolves conflicts (later classes override earlier ones)
  //   - Keeps only the final value for each CSS property
  //   - Example: "mt-2 mt-4" becomes "mt-4"
  //
  // The combination allows for flexible, conflict-free class composition
  return twMerge(clsx(inputs))
}

// ========================================
// HOW THIS IS USED IN COMPONENTS
// ========================================
/*
Example 1: Button component with variant support

interface ButtonProps {
  variant?: 'primary' | 'secondary';
  className?: string;
}

function Button({ variant = 'primary', className, ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        // Base styles always applied
        "px-4 py-2 rounded font-medium transition-colors",
        
        // Variant-specific styles
        {
          "bg-blue-500 text-white hover:bg-blue-600": variant === 'primary',
          "bg-gray-200 text-gray-900 hover:bg-gray-300": variant === 'secondary',
        },
        
        // Allow custom classes from props (can override defaults)
        className
      )}
      {...props}
    />
  );
}

Example 2: Card with conditional states

function Card({ isHovered, isActive, className }) {
  return (
    <div
      className={cn(
        "p-4 rounded-lg border",
        isHovered && "shadow-lg",
        isActive && "border-blue-500",
        className
      )}
    >
      Content
    </div>
  );
}

Example 3: Handling Tailwind conflicts

// Without cn():
// <div className="text-sm p-4 text-lg p-2">
// Result: All classes applied, creates CSS conflicts

// With cn():
cn("text-sm p-4", "text-lg p-2")
// Result: "text-lg p-2" (later values win)
*/