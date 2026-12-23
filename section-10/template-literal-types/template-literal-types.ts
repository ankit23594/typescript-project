type ReadPermissions = 'read' | 'no-read';
type WritePermissions = 'write' | 'no-write';

// suppose FilePermissions need all possible combinations of above types

type FilePermissions = 'no-read-write' | 'read-no-write' | 'no-read-no-write' | 'read-write';

// Alternatively we can use template literals in TS to create this combo.

type FilePermissions1 = `${ReadPermissions}-${WritePermissions}`;

/* Another example of template literal */

type DataFile = {
    data: string,
    permissions: FilePermissions
};

type DataFileEventName = `${keyof DataFile}Changed`;

type DataFileEvents = {
    [K in DataFileEventName]: () => void;           // we want to store some functions to trigger corresponding to each event change in DataFile.
};
