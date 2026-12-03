import { Board } from './board';

const out: HTMLPreElement = document.getElementById('output') as HTMLPreElement;
const log: HTMLOListElement = document.getElementById('log') as HTMLOListElement;
const undoButton: HTMLButtonElement = document.getElementById('undo') as HTMLButtonElement;
const resetButton: HTMLButtonElement = document.getElementById('reset') as HTMLButtonElement;
const boxRowButtons: NodeListOf<HTMLButtonElement> = document.querySelectorAll('#swap-box-row .box-row-button');
const boxColButtons: NodeListOf<HTMLButtonElement> = document.querySelectorAll('#swap-box-col .box-col-button');
const withinBoxRowParents: NodeListOf<HTMLButtonElement> = document.querySelectorAll('#swap-row .within-box-parent');
const withinBoxRowChoices: NodeListOf<HTMLButtonElement> = document.querySelectorAll('#swap-row .within-box-choice');
const withinBoxColParents: NodeListOf<HTMLButtonElement> = document.querySelectorAll('#swap-col .within-box-parent');
const withinBoxColChoices: NodeListOf<HTMLButtonElement> = document.querySelectorAll('#swap-col .within-box-choice');
let board: Board = new Board();
const history: { label: string; undo: () => void }[] = [];
const resetPendingSelections: (() => void)[] = [];

function render(): void {
    out.textContent = board.toString();
    log.replaceChildren(...history.map(({ label }: { label: string }): HTMLLIElement => {
        const entry: HTMLLIElement = document.createElement('li');
        entry.textContent = label;
        return entry;
    }));
    undoButton.disabled = history.length === 0;
}

function performSwap(method: string, args: number[], swap: (args: number[]) => void): void {
    swap(args);
    history.push({
        label: `${method}(${args.join(', ')})`,
        undo: (): void => swap(args),
    });
    render();
}

function registerButtonSwap(
    buttons: NodeListOf<HTMLButtonElement>,
    method: string,
    swap: (args: number[]) => void,
): void {
    let selectedPosition: number | undefined;
    const updateSelection = (): void => {
        buttons.forEach((button: HTMLButtonElement): void => {
            const isSelected: boolean = Number(button.dataset.swapPosition) === selectedPosition;
            button.setAttribute('aria-pressed', String(isSelected));
        });
    };
    resetPendingSelections.push((): void => {
        selectedPosition = undefined;
        updateSelection();
    });

    buttons.forEach((button: HTMLButtonElement): void => {
        button.addEventListener('click', (): void => {
            const clickedPosition = Number(button.dataset.swapPosition);
            if (selectedPosition === undefined) {
                selectedPosition = clickedPosition;
            } else if (selectedPosition === clickedPosition) {
                selectedPosition = undefined;
            } else {
                const firstPosition: number = selectedPosition;
                selectedPosition = undefined;
                performSwap(method, [firstPosition, clickedPosition], swap);
            }
            updateSelection();
        });
    });
}

function registerWithinBoxSwap(
    parentButtons: NodeListOf<HTMLButtonElement>,
    choiceButtons: NodeListOf<HTMLButtonElement>,
    method: string,
    swap: (args: number[]) => void,
): void {
    let selectedParent: number | undefined;
    let selectedChoice: number | undefined;

    const updateSelection = (): void => {
        parentButtons.forEach((button: HTMLButtonElement): void => {
            const isSelected: boolean = Number(button.dataset.swapPosition) === selectedParent;
            button.setAttribute('aria-pressed', String(isSelected));
        });
        choiceButtons.forEach((button: HTMLButtonElement): void => {
            const isSelected: boolean = Number(button.dataset.swapPosition) === selectedChoice;
            button.setAttribute('aria-pressed', String(isSelected));
            button.disabled = selectedParent === undefined;
        });
    };
    resetPendingSelections.push((): void => {
        selectedParent = undefined;
        selectedChoice = undefined;
        updateSelection();
    });

    parentButtons.forEach((button: HTMLButtonElement): void => {
        button.addEventListener('click', (): void => {
            const clickedPosition = Number(button.dataset.swapPosition);
            if (selectedParent === clickedPosition) {
                selectedParent = undefined;
            } else {
                selectedParent = clickedPosition;
            }
            selectedChoice = undefined;
            updateSelection();
        });
    });

    choiceButtons.forEach((button: HTMLButtonElement): void => {
        button.addEventListener('click', (): void => {
            if (selectedParent === undefined) {
                return;
            }
            const clickedPosition = Number(button.dataset.swapPosition);
            if (selectedChoice === undefined) {
                selectedChoice = clickedPosition;
            } else if (selectedChoice === clickedPosition) {
                selectedChoice = undefined;
            } else {
                const args: number[] = [selectedParent, selectedChoice, clickedPosition];
                selectedParent = undefined;
                selectedChoice = undefined;
                performSwap(method, args, swap);
            }
            updateSelection();
        });
    });
}

registerButtonSwap(boxRowButtons, 'swapBoxRow', (args: number[]): void => {
    board.swapBoxRow(args[0], args[1]);
});
registerButtonSwap(boxColButtons, 'swapBoxCol', (args: number[]): void => {
    board.swapBoxCol(args[0], args[1]);
});
registerWithinBoxSwap(withinBoxRowParents, withinBoxRowChoices, 'swapRow', (args: number[]): void => {
    board.swapRow(args[0], args[1], args[2]);
});
registerWithinBoxSwap(withinBoxColParents, withinBoxColChoices, 'swapCol', (args: number[]): void => {
    board.swapCol(args[0], args[1], args[2]);
});

undoButton.addEventListener('click', (): void => {
    const last: { label: string; undo: () => void } | undefined = history.pop();
    last?.undo();
    render();
});

resetButton.addEventListener('click', (): void => {
    board = new Board();
    history.length = 0;
    resetPendingSelections.forEach((resetSelection: () => void): void => resetSelection());
    render();
});

render();
