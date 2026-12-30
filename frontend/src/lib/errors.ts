import { BaseError, ContractFunctionRevertedError } from "viem";

const errorMessages: Record<string, string> = {
    "Only admin": "Only the administrator can perform this action.",
    "Unauthorized role": "Your account does not have permission.",
    "Invalid address": "Please select a valid wallet address.",
    "Invalid role": "Please select a valid role.",
    "Account already has a role": "This wallet already has an assigned role.",
    "Account has no role": "This wallet has no role to revoke.",
    "Admin cannot hold approval roles": "The administrator cannot hold an approval role.",
    "Version is required": "Please enter a release version.",
    "Invalid artifact hash": "The artifact hash is invalid.",
    "Release does not exist": "The requested release does not exist.",
    "Release is not pending QA": "This release has already received a QA decision.",
    "QA approval required": "QA approval is required before manager approval.",
    "Developer cannot approve own release": "Developers cannot approve their own releases.",
    "QA and manager must be different": "QA and manager approvals require different wallets.",
};

export function getErrorMessage(error: unknown): string {
    if (error instanceof BaseError) {
        const revertError = error.walk(
            (err) => err instanceof ContractFunctionRevertedError
        );

        if (revertError instanceof ContractFunctionRevertedError) {
            const reason = revertError.reason;

            if (reason) {
                return errorMessages[reason] ?? reason;
            }
        }

        return error.shortMessage || "Blockchain operation failed.";
    }

    if (error instanceof Error) {
        return errorMessages[error.message] ?? error.message;
    }

    return "An unexpected error occurred. Please try again.";
}