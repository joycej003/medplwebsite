document.querySelectorAll("main.story-content details").forEach((selected) => {
    selected.addEventListener("toggle", () => {
        const container = selected.parentElement;
        const choices = [...container.children].filter((element) =>
            element instanceof HTMLDetailsElement || element.matches("a, br")
        );
        const otherChoices = choices.filter((choice) => choice !== selected);

        if (selected.open) {
            otherChoices.forEach((choice) => {
                choice.dataset.hiddenBeforeChoice = String(choice.hidden);
                choice.hidden = true;
            });
            return;
        }

        otherChoices.forEach((choice) => {
            if (choice.dataset.hiddenBeforeChoice === undefined) return;
            choice.hidden = choice.dataset.hiddenBeforeChoice === "true";
            delete choice.dataset.hiddenBeforeChoice;
        });
    });
});
