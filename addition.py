"""Simple addition program.

This module demonstrates adding two numbers. It can be used as a
stand‑alone script or imported as a function.
"""

from __future__ import annotations


def add(a: float, b: float) -> float:
    """Return the sum of *a* and *b*.

    Parameters
    ----------
    a, b : float
        Numbers to add.

    Returns
    -------
    float
        The sum of the two numbers.
    """
    return a + b


if __name__ == "__main__":
    import argparse

    parser = argparse.ArgumentParser(description="Add two numbers.")
    parser.add_argument("a", type=float, help="First number")
    parser.add_argument("b", type=float, help="Second number")
    args = parser.parse_args()

    result = add(args.a, args.b)
    print(result)
