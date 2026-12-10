---
title: "Good Architecture Is an Iterative Search for Minimum Friction"
description: "What software design, machine learning, Agile development, and evolution have in common: discovering reusable structures and reducing workflow adaptation friction."
publishedAt: "2026-12-10"
type: article
tags: ["software architecture", "agile", "machine learning", "workflow design", "evolutionary architecture", "ai", "system design"]
draft: false
---

*What software design, machine learning, Agile development, and evolution have in common.*

Software architecture is often discussed in terms of scalability, performance, security, modularity, and maintainability. These are essential qualities, but I believe there is another dimension that deserves equal attention:

**How easily can people adapt their existing ways of working to a new system?**

This thought emerged during a casual conversation about software systems and business workflows. It led me to an interesting connection between software architecture, machine learning, Agile development, and even biological evolution.

The underlying principle is simple: **Good systems emerge through repeated observation, abstraction, experimentation, and refinement.**

![Iterative architecture: observe diverse workflows, discover common patterns, design a flexible default with extensions, then build, observe, measure and refine.](/images/articles/iterative-software-architecture-minimum-friction/iterative-architecture.webp)

*The diagram illustrates a default workflow with extensions for genuine variations. The 80–90% figure is an example of coverage a team might evaluate against its own workflows.*

## 1. The Problem: Everyone Works Differently

Imagine we are designing a software system for a medical laboratory.

One laboratory technician follows an 11-step process. Another follows 15 steps. A third follows 20.

Even when they are trying to accomplish essentially the same objective, their workflows may differ in sequence, responsibilities, decision points, and exceptions.

A conventional approach might attempt to standardize everything into one predefined workflow.

But that raises an important question:

**Should users adapt themselves to the software, or should software architecture accommodate the natural diversity of user workflows?**

Neither extreme is desirable. Supporting every variation independently would create an unmaintainable system. Forcing everyone into one rigid process would create unnecessary resistance.

A good architect must find the balance.

## 2. Architecture as the Discovery of Common Patterns

Suppose we study the workflows of 100 users.

We discover that although their processes appear different, many underlying activities are common.

For example, a medical laboratory workflow might contain these reusable activities:

- Patient registration and identification
- Test ordering and sample collection
- Sample validation and processing
- Quality checks and exception handling
- Result verification and authorization
- Report generation and delivery

Different laboratories may combine or sequence these activities differently, subject to clinical, regulatory, and operational constraints.

The architect’s responsibility is to discover these common building blocks, identify necessary dependencies, and design flexible pathways around them.

The objective is not necessarily to discover one perfect workflow.

It is to develop an architecture in which the maximum practical number of users can accomplish their objectives with the minimum necessary deviation from their existing processes.

This suggests an interesting measure of architectural quality: **workflow adaptation friction**.

## 3. Can We Measure Architectural Friction?

Consider two competing architectures.

Architecture A supports 90% of existing workflows, but users must substantially modify their processes.

Architecture B supports 85%, but those users require very little modification.

Which is better?

Coverage alone cannot answer that question. We also need to consider the effort required to adopt the system.

We could conceptualize architectural friction as:

**F(A) = (1/N) × Σᵢ C(Wᵢ, A)**, for i = 1 to N.

Where:

- A is the proposed architecture.
- Wᵢ is an existing user workflow.
- C(Wᵢ, A) represents the cost of adapting that workflow to the architecture.
- N is the number of workflows evaluated.

Adaptation cost could include additional steps, training effort, changed sequences, manual workarounds, and operational disruption. For a fair comparison, unsupported workflows must also be accounted for, either through a coverage constraint or an explicit penalty.

This is not an established universal metric, but a conceptual model that could be made measurable.

The architectural objective becomes:

**Minimize overall workflow friction while satisfying business, safety, regulatory, performance, and maintainability requirements.**

A system that is easy to adopt but violates essential business constraints is not a good system.

## 4. The Connection to Machine Learning

This line of thinking reminded me of machine learning.

A machine learning model processes many examples, identifies statistical patterns, and adjusts its parameters to reduce a defined loss function.

Similarly, a software architect studies many workflows, identifies recurring structures, and refines an architecture to reduce adaptation friction.

There is an important distinction, however.

In machine learning, optimization is generally performed through mathematical algorithms. In conventional software architecture, abstraction and design decisions are made through engineering judgment, supported by observation and measurement.

Nevertheless, the conceptual similarity is striking.

Both approaches attempt to discover useful generalizations from diverse examples. And both face a common danger: overfitting.

An architecture designed to perfectly reproduce every observed workflow may become so complicated that it struggles to accommodate future requirements.

The goal should be generalization, not memorization.

## 5. What Large Language Models Teach Us About Iteration

Large language models provide another useful analogy.

The Transformer architecture was introduced in 2017. Since then, researchers have iteratively improved model architectures, training strategies, data preparation, and evaluation methods.

Within model training, optimization is itself iterative. A model repeatedly makes predictions, computes a loss, and updates its parameters through gradient-based optimization.

The underlying architecture generally remains fixed during an individual training run, while its learned parameters evolve.

This reveals two different levels of improvement:

- **Learning within an architecture**, where parameters are optimized repeatedly.
- **Improving the architecture itself**, where researchers experiment with new designs and evaluate their results.

Software systems can benefit from a comparable distinction.

We can continuously optimize workflows within an existing architecture. But sometimes feedback reveals that the architecture itself needs to change.

Good engineering requires recognizing the difference.

## 6. Why Agile Architecture Makes Sense

If we accept that architecture is an optimization problem, attempting to design the entire system perfectly before implementation becomes questionable.

We rarely understand every workflow, exception, or future requirement at the beginning.

Instead, we can follow an iterative approach.

First, observe a representative set of workflows and identify their common structures. Then build a small but functional system around those structures.

Allow real users to work with it. Observe where they encounter resistance.

Measure the friction, identify recurring problems, and refine the architecture.

Gradually expand the system to accommodate additional workflows without unnecessarily complicating the common experience.

This resembles Agile development, but with an architectural objective rather than merely an incremental delivery objective.

Each iteration should improve the architecture’s ability to accommodate real-world diversity at an acceptable cost.

There is also an important distinction between making local adjustments and improving the underlying design.

Adding special-case logic for every new user might reduce immediate friction but increase long-term complexity.

Sometimes the better solution is to revisit the abstraction itself.

## 7. The Broader Connection: Evolution

The same principle appears, in a different form, in biological evolution.

Evolution does not begin with a complete blueprint of an ideal organism.

Heritable variation arises across generations. Environmental pressures influence which variations persist and spread.

Over long periods, this process can produce complex adaptations.

Biological evolution is not consciously optimizing toward a predetermined goal, unlike software engineering. But both illustrate how complex systems can change through repeated variation and feedback.

This suggests a broader lesson.

We should avoid treating our initial designs as final truths.

Whether developing software, refining a business process, or improving a personal habit, we can benefit from making manageable changes, observing outcomes, and retaining what works.

Not every iteration produces an improvement. The quality of the feedback and the criteria used to evaluate it matter enormously.

## 8. A Practical Architectural Philosophy

I would summarize this approach through five principles:

1. **Observe before abstracting.** Understand how people actually work, rather than relying exclusively on how processes are documented.
2. **Discover commonality without erasing legitimate differences.** Reuse common capabilities while preserving necessary variations.
3. **Optimize for friction, not merely feature coverage.** Supporting a workflow means little if using it is unnecessarily difficult.
4. **Evolve through measured feedback.** Treat architecture as something that can improve through evidence, not just upfront design.
5. **Balance adaptability with structural simplicity.** Every new extension introduces a cost; not every exception deserves a permanent architectural feature.

These principles are compatible with established approaches such as domain-driven design, process mining, configurable workflows, and evolutionary architecture.

The interesting opportunity is to connect them through an explicit optimization objective.

## 9. Could AI Help Discover Better Architectures?

This thinking leads to another possibility.

What if we could feed hundreds of existing business workflows into an AI-assisted analysis system?

Such a system might identify recurring activities, detect common sequences, highlight variations, and propose reusable workflow components.

It could then estimate how much adaptation different architectural alternatives would require.

Human architects would still need to validate dependencies, safety constraints, business semantics, and technical feasibility.

But AI could make the discovery and comparison process substantially more systematic.

Rather than asking AI to generate an architecture from a short requirements document, we could ask it to learn from the diversity of actual workflows and help us evaluate alternative designs.

That could become a powerful application of AI in solution architecture.

## Conclusion: Architecture Is Not a One-Time Act

A good architect does not simply design a system that works.

A good architect tries to discover the simplest useful structure that accommodates diverse real-world needs, and then continuously refines that structure as understanding improves.

The objective is not zero friction at any cost. Nor is it maximum flexibility without constraints.

It is to achieve the best practical balance between usability, adaptability, simplicity, reliability, and long-term sustainability.

My central takeaway is this:

**Good software architecture is an iterative search for reusable structures that minimize the friction between how people naturally work and how a system enables them to work.**

Perhaps this is also a useful principle beyond software engineering.

We do not need to discover the perfect solution on the first attempt.

We need to build something sound, learn from reality, and improve it deliberately.

*An architectural reflection inspired by an informal conversation while driving home.*

## References

- Agile principles on frequent delivery, technical excellence, and regular reflection. [Principles behind the Agile Manifesto](https://agilemanifesto.org/principles.html)
- Incremental architecture and fitness functions for evaluating how well a system meets its goals as it changes. [Building Evolutionary Architectures](https://evolutionaryarchitecture.com/)
- How event logs can reveal actual workflows, including variants and delays. [IEEE Task Force on Process Mining’s Process Mining Manifesto](https://iris.luiss.it/retrieve/6f849f2f-62ca-47fc-bcd6-39943a6a2003/978-3-642-28108-2_19.pdf)
- An introduction to loss, gradient descent, generalization, and overfitting. [Google’s Machine Learning Crash Course](https://developers.google.com/machine-learning/crash-course)
- [Attention Is All You Need (2017)](https://arxiv.org/abs/1706.03762)
